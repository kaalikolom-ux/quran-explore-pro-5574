const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/37.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  108: {
    bn: "এবং আমরা পরবর্তী মানবপ্রজন্মসমূহের মাঝে তার অনন্য স্মৃতি ও গৌরবময় ইতিহাস সংরক্ষণ করেছি (তারাখনা 'আলাইহি ফিল আখিরীন - taraknā 'alayhi fī l-ākhirīn)।",
    en: "And We preserved his honorable remembrance and monumental legacy among subsequent historical generations.",
    core_bn: "পরবর্তী প্রজন্মের মাঝে ইব্রাহীমের চিরন্তন স্মৃতি",
    core_en: "Preservation of Abraham's historical memory and ethical paradigm across subsequent civilizations",
    meta_bn: "ইব্রাহীমের আত্মত্যাগ ও সত্যনিষ্ঠা মানব সভ্যতার ইতিহাসে এক স্থায়ী ও অবিনশ্বর নৈতিক বাতিঘর হিসেবে বেঁচে আছে।",
    meta_en: "Information conservation embeds the Abrahamic paradigm as an enduring ethical archetype throughout world history.",
    lexicon: "تَرَكْنَا عَلَيْهِ فِي الْآخِرِينَ: We left for him among later generations."
  },
  109: {
    bn: "ইব্রাহীমের ওপর চিরন্তন শান্তি, নিরাপত্তা ও ঐশ্বরিক স্বীকৃতি বর্ষিত হোক (সালামুন 'আলা ইবরাহীম - salāmun 'alā ibrāhīm)।",
    en: "'Peace, universal harmony, and eternal safety be upon Abraham!'",
    core_bn: "ইব্রাহীমের ওপর চিরন্তন শান্তির ঘোষণা",
    core_en: "Universal cosmic benediction conferring perpetual peace and safety upon Abraham",
    meta_bn: "স্রষ্টার পক্ষ থেকে সালাম ও শান্তির ঘোষণা কোনো সৃষ্টিশীল মানুষের আত্মিক শ্রেষ্ঠত্বের সর্বোচ্চ সম্মাননা।",
    meta_en: "Divine transmission of peace (Salam) confers ultimate cosmic recognition upon the patriarch of monotheism.",
    lexicon: "سَلَامٌ عَلَىٰ إِبْرَاهِيمَ: peace be upon Abraham."
  },
  110: {
    bn: "নিশ্চয়ই আমরা এভাবেই গঠনমূলক সৎকর্মশীল ও নিষ্ঠাবানদের (আল-মুহসিনীন - al-muḥsinīn) সর্বোত্তম পুরস্কৃত করে থাকি।",
    en: "Indeed, thus do We reward the dedicated agents of moral and operational excellence.",
    core_bn: "সৎকর্মশীলদের পুরস্কৃত করার সার্বজনীন নিয়ম",
    core_en: "Systemic invariance in compounding the dividends of individuals committed to moral excellence",
    meta_bn: "সৎকর্ম ও নিষ্ঠা মহাবিশ্বের কর্মফলের বিধানে চিরকাল সংরক্ষিত থাকে এবং বহুগুণে বৃদ্ধি পায়।",
    meta_en: "Work executed with high ethical fidelity is conserved and rewarded by the fundamental thermodynamic balance.",
    lexicon: "نَجْزِي الْمُحْسِنِينَ: We reward the doers of good/excellence."
  },
  111: {
    bn: "নিশ্চয়ই সে ছিল আমাদের পরম নিষ্ঠাবান ও সত্যেVerified বিশ্বাসী দাসদের অন্যতম (মিন 'ইবাদিনাল মু'মিনীন - min 'ibādinā l-mu'minīn)।",
    en: "Indeed, he was authentically among Our devoted servants anchored in verified conviction.",
    core_bn: "বিশ্বস্ত ও নিবেদিত বান্দা হিসেবে স্বীকৃতি",
    core_en: "Supreme certification of Abraham's status as a verified servant of the cosmic Architect",
    meta_bn: "ইব্রাহীমের জীবনের প্রতিটি মুহূর্ত ছিল সত্যের ওপর অবিচল আস্থা ও আনুগত্যের বাস্তব প্রমাণ।",
    meta_en: "Verified conviction (iman) elevates conscious agents into stable nodes of universal harmony.",
    lexicon: "مِنْ عِبَادِنَا الْمُؤْمِنِينَ: of Our believing servants."
  },
  112: {
    bn: "এবং আমরা তাকে ইসহাকের শুভ সংবাদ প্রদান করেছিলাম (বাশশারনাহু বি-ইসহাক্ব - bashsharnāhu bi-is-ḥāq)—যে ছিল সৎকর্মশীলদের মধ্য থেকে এক দূরদর্শী নবী (নাবিয়্যাম মিনাস সালিহীন - nabiyyam mina ṣ-ṣāliḥīn)।",
    en: "And We conveyed unto him the glad tidings of Isaac—a designated Prophet from among the righteous builders.",
    core_bn: "ইসহাকের নবী হিসেবে সুসংবাদ",
    core_en: "Herald of the birth and prophetic appointment of Isaac within the lineage of righteous reformers",
    meta_bn: "বার্ধক্যে পুত্র সন্তান লাভ এবং তার নবী হওয়া ছিল ইব্রাহীমের আত্মত্যাগের এক অনন্য ঐশ্বরিক উপহার।",
    meta_en: "Generational continuity of enlightened prophetic leadership manifested through the birth of Isaac.",
    lexicon: "بَشَّرْنَاهُ بِإِسْحَاقَ: We gave him good tidings of Isaac; نَبِيًّا مِّنَ الصَّالِحِينَ: a prophet from the righteous."
  },
  113: {
    bn: "এবং আমরা তার ওপর এবং ইসহাকের ওপর বিপুল কল্যাণ ও বরকত বর্ষণ করেছিলাম (বারাকনা 'আলাইহি ওয়া 'আলা ইসহাক্ব - bāraknā 'alayhi wa-'alā is-ḥāq); আর তাদের উভয়ের বংশধরদের মধ্যে কেউ কেউ আছে সৎকর্মশীল ও গঠনমূলক (মুহসিন - muḥsin), আবার কেউ কেউ নিজেদের ওপর স্পষ্ট অবিচারকারী ও সীমালঙ্ঘনকারী (দ্বালিমুল লিনাফসিহী মুবীন - ẓālimul li-nafsihī mubīn)।",
    en: "And We showered immense blessings upon him and upon Isaac; yet among their descendant lineage are some who are constructive agents of good, while others commit blatant systemic injustice against their own souls.",
    core_bn: "ইব্রাহীম ও ইসহাকের ওপর বরকত এবং বংশধরদের নৈতিক ভিন্নতা",
    core_en: "Abundant blessings upon Abraham and Isaac, coupled with genetic/moral differentiation among their progeny",
    meta_bn: "বংশমর্যাদা কাউকে স্বয়ংক্রিয়ভাবে ধার্মিক করে না; নবীর বংশধর হলেও প্রতিটি ব্যক্তিকে নিজ কর্মের আলোকেই ভালো বা মন্দ হতে হয়।",
    meta_en: "Moral agency is non-heritable; lineage confers zero automatic virtue, requiring each individual node to choose between excellence and degradation.",
    lexicon: "بَارَكْنَا عَلَيْهِ: We blessed him; مُحْسِنٌ (muḥsinun): a doer of good; ظَالِمٌ لِّنَفْسِهِ: unjust to his own self."
  },
  114: {
    bn: "আর আমরা অবশ্যই মূসা ও হারূনের প্রতি বিশেষ অনুগ্রহ ও জ্ঞান দান করেছিলাম (মানান্না 'আলা মূসা ওয়া হারূন - manannā 'alā mūsā wa-hārūn)।",
    en: "And We certainly conferred profound favor and systemic empowerment upon Moses and Aaron.",
    core_bn: "মূসা ও হারূনের প্রতি ঐশ্বরিক অনুগ্রহ",
    core_en: "Conferral of divine favor, prophetic authority, and historical empowerment upon Moses and Aaron",
    meta_bn: "বনী ইসরাঈলকে ফেরাউনের দাসত্ব থেকে মুক্ত করার জন্য মূসা ও হারূনকে যৌথ নেতৃত্বের জ্ঞান দেওয়া হয়েছিল।",
    meta_en: "Collaborative prophetic leadership empowered the emancipation of an oppressed populace from imperial tyranny.",
    lexicon: "مَنَنَّا عَلَىٰ مُوسَىٰ وَهَارُونَ: We favored Moses and Aaron."
  },
  115: {
    bn: "এবং আমরা তাদের উভয়কে এবং তাদের সম্প্রদায়কে সেই মহা নিদারুণ সংকট ও দাসত্বের নিপীড়ন থেকে উদ্ধার করেছিলাম (নাজ্জায়নাহুমা ওয়া ক্বাওমাহুমা মিনাল কারবিল 'আজ়ীম - najjaynāhumā wa-qawmahumā mina l-karbi l-'aẓīm)।",
    en: "And We safely delivered them both and their entire community from the crushing catastrophe of systemic oppression.",
    core_bn: "মহা সংকট ও দাসত্ব থেকে বনী ইসরাঈলের মুক্তি",
    core_en: "Systemic liberation of an entire enslaved demographic from genocidal imperial domination",
    meta_bn: "ফেরাউনের প্রাতিষ্ঠানিক অত্যাচার ও শিশু হত্যা থেকে একটি পুরো জাতিকে মুক্ত করা মানবমুক্তির ইতিহাসে এক অনন্য ঘটনা।",
    meta_en: "Socio-political emancipation from structural enslavement represents a critical milestone in human ethical progress.",
    lexicon: "نَجَّيْنَاهُمَا وَقَوْمَهُمَا: We rescued them both and their people; الْكَرْبِ الْعَظِيمِ: the great distress/oppression."
  },
  116: {
    bn: "এবং আমরা তাদের বিজয় অর্জনে সক্রিয় সাহায্য করেছিলাম (নাসারনা-হুম - naṣarnāhum), ফলে তারাই চূড়ান্ত বিজয়ী ও প্রভাবশালী শক্তিতে পরিণত হয়েছিল (ফা-কা-নূ হুমুল গালিবীন - fa-kānū humu l-ghālibīn)।",
    en: "And We supported them with victorious assistance, so that they emerged as the dominant and triumphant force.",
    core_bn: "ঐশ্বরিক সাহায্যে নির্যাতিতদের চূড়ান্ত বিজয়",
    core_en: "Strategic empowerment reversing power asymmetries to render the oppressed completely triumphant",
    meta_bn: "যতই পরাক্রমশালী সাম্রাজ্য হোক না কেন, জুলুমের অবসান ঘটিয়ে সত্য ও ন্যায়ের অনুসারীরাই শেষ পর্যন্ত জয়ী হয়।",
    meta_en: "Asymmetric power dynamics collapse when moral coherence aligns with strategic historical necessity.",
    lexicon: "نَصَرْنَاهُمْ: We helped them; الْغَالِبِينَ (al-ghālibīn): the victors/dominant."
  },
  117: {
    bn: "এবং আমরা তাদের উভয়কে সুস্পষ্ট, যুক্তিগ্রাহ্য ও প্রামাণ্য সংবিধান-গ্রন্থ তাওরাত প্রদান করেছিলাম (আল-কিতাবাল মুসতাদ্বীন - al-kitāba l-mustabīn)।",
    en: "And We gave them both the elucidating, crystal-clear Scripture making all principles manifest.",
    core_bn: "সুস্পষ্ট ও আলোকোজ্জ্বল কিতাব প্রদান",
    core_en: "Transmission of the clarifying, logically coherent foundational legal codex (the Torah)",
    meta_bn: "তাওরাত ছিল বনী ইসরাঈলের জন্য আইন, বিজ্ঞান ও সামাজিক শৃঙ্খলার এক দ্ব্যর্থহীন স্পষ্ট সংহিতা।",
    meta_en: "Codified statutory legislation (al-kitab al-mustabin) established rigorous legal clarity for state-building.",
    lexicon: "الْكِتَابَ الْمُسْتَبِينَ (al-kitāba l-mustabīn): the clear, elucidating Book."
  },
  118: {
    bn: "এবং আমরা তাদের উভয়কে নিখুঁত, সরল ও ভারসাম্যপূর্ণ পথের সুদৃঢ় দিকনির্দেশনা দিয়েছিলাম (হাদায়নাহুমাস সিরাত্বাল মুসতাক্বীম - hadaynāhumā ṣ-ṣirāṭa l-mustaqīm)।",
    en: "And We guided them both steadfastly along the straight, mathematically balanced trajectory.",
    core_bn: "সরল ও ভারসাম্যপূর্ণ পথের নির্দেশনা",
    core_en: "Guiding the prophetic leaders along the calibrated straight trajectory of moral balance",
    meta_bn: "চরমপন্থা বর্জন করে ব্যক্তি ও সমাজ পরিচালনার জন্য ভারসাম্যপূর্ণ সরল পথই শ্রেষ্ঠ জীবনপদ্ধতি।",
    meta_en: "The straight path optimizes social governance by balancing legal discipline with human compassion.",
    lexicon: "هَدَيْنَاهُمَا الصِّرَاطَ الْمُسْتَقِيمَ: We guided them both to the straight path."
  },
  119: {
    bn: "এবং আমরা পরবর্তী সর্বকালের মানবপ্রজন্মসমূহের মাঝে তাদের উভয়ের স্মৃতির গৌরবময় ঐতিহ্য সংরক্ষণ করেছি (তারাখনা 'আলাইহিমা ফিল আখিরীন - taraknā 'alayhimā fī l-ākhirīn)।",
    en: "And We preserved their honorable remembrance and heroic legacy among subsequent historical generations.",
    core_bn: "পরবর্তী প্রজন্মের মাঝে মূসা ও হারূনের স্মৃতির সংরক্ষণ",
    core_en: "Historical preservation of the transformative leadership of Moses and Aaron across future generations",
    meta_bn: "মুক্তিকামী নেতাদের ত্যাগ ও বীরত্বগাথা পরবর্তী যুগের প্রতিটি বিপ্লব ও সংস্কারের জন্য চিরন্তন প্রেরণা।",
    meta_en: "Civilizational memory archives the liberators as permanent archetypes of resilience against tyranny.",
    lexicon: "تَرَكْنَا عَلَيْهِمَا فِي الْآخِرِينَ: We left for both of them among later generations."
  },
  120: {
    bn: "মূসা ও হারূনের ওপর চিরন্তন শান্তি, নিরাপত্তা ও মর্যাদা বর্ষিত হোক (সালামুন 'আলা মূসা ওয়া হারূন - salāmun 'alā mūsā wa-hārūn)।",
    en: "'Peace, universal harmony, and eternal safety be upon Moses and Aaron!'",
    core_bn: "মূসা ও হারূনের ওপর চিরন্তন শান্তির ঘোষণা",
    core_en: "Universal cosmic benediction conferring perpetual peace and safety upon Moses and Aaron",
    meta_bn: "ঐতিহাসিক দুই ভাইয়ের সংহতি ও ত্যাগকে মহাবিশ্বের অধিপতি চিরন্তন শান্তির বার্তা দিয়ে ভূষিত করেছেন।",
    meta_en: "Cosmic transmission of peace validates their synergistic leadership as an enduring model of brotherhood.",
    lexicon: "سَلَامٌ عَلَىٰ مُوسَىٰ وَهَارُونَ: peace be upon Moses and Aaron."
  },
  121: {
    bn: "নিশ্চয়ই আমরা এভাবেই গঠনমূলক সৎকর্মশীল ও নিষ্ঠাবানদের (আল-মুহসিনীন - al-muḥsinīn) সর্বোত্তম পুরস্কৃত করে থাকি।",
    en: "Indeed, thus do We reward the dedicated agents of moral and operational excellence.",
    core_bn: "সৎকর্মশীলদের প্রতিদানের অপরিবর্তনীয় নিয়ম",
    core_en: "Universal systemic principle ensuring compounding dividends for creators of moral excellence",
    meta_bn: "ন্যায় ও সত্যের সংগ্রামে যাঁরা অবিচল থাকেন, তাঁদের কাজের ফলাফল কখনোই বৃথা যায় না।",
    meta_en: "Moral energy invested in human liberation is conserved and amplified across cosmic history.",
    lexicon: "نَجْزِي الْمُحْسِنِينَ: We reward the good-doers."
  },
  122: {
    bn: "নিশ্চয়ই তারা উভয়েই ছিল আমাদের পরম নিষ্ঠাবান ও সত্যেVerified বিশ্বাসী দাসদের অন্তর্ভুক্ত (মিন 'ইবাদিনাল মু'মিনীন - min 'ibādinā l-mu'minīn)।",
    en: "Indeed, they were both authentically among Our devoted servants anchored in verified conviction.",
    core_bn: "বিশ্বাসী দাস হিসেবে মূসা ও হারূনের মর্যাদা",
    core_en: "Supreme certification of Moses and Aaron as verified servants anchored in cognitive fidelity",
    meta_bn: "প্রকৃত বিশ্বাসের শক্তিতে বলীয়ান হয়েই তাঁরা তৎকালীন পৃথিবীর সবচেয়ে ক্ষমতাশালী পরাশক্তি ফেরাউনকে প্রতিহত করেছিলেন।",
    meta_en: "Verified conviction provided the psychological fortress required to confront the peak superpower of the Bronze Age.",
    lexicon: "مِنْ عِبَادِنَا الْمُؤْمِنِينَ: of Our believing servants."
  },
  123: {
    bn: "আর নিশ্চয়ই ইলিয়াসও ছিল সত্যের প্রেরিত রাসূলদের অন্যতম (লা-মিনাল মুরসালীন - la-mina l-mursalīn)।",
    en: "And undeniably, Elijah was authentically among the designated universal messengers.",
    core_bn: "ইলিয়াসের রাসূল হিসেবে স্বীকৃতি",
    core_en: "Unambiguous verification of Elijah's prophetic mandate within the universal prophetic lineage",
    meta_bn: "ইলিয়াস (আঃ) ছিলেন আরবের উত্তরের জনপদে প্রচলিত পৌত্তলিকতার বিরুদ্ধে এক নির্ভীক সত্য প্রচারক।",
    meta_en: "Elijah represents a critical node in the levantine prophetic lineage confronting entrenched pagan state cults.",
    lexicon: "وَإِنَّ إِلْيَاسَ: and indeed Elijah; لَمِنَ الْمُرْسَلِينَ: surely of the messengers."
  },
  125: {
    bn: "'তোমরা কি এক কল্পিত জড় প্রতিমা বা 'বা'ল' দেবতার পূজা করছো (আতাদ্'ঊনা বা'লান - a-tad'ūna ba'lan), আর বর্জন করছো সর্বশ্রেষ্ঠ সুনিপুণ স্রষ্টাকে (ওয়া তাযারূনা আহসানাল খালিক্বীন - wa-tadharūna aḥsana l-khāliqīn)?'",
    en: "'Do you invoke a fabricated mineral idol named Baal, while abandoning the Supreme Architect, the Absolute Best of Creators?'",
    core_bn: "কাল্পনিক প্রতিমার পূজা বনাম শ্রেষ্ঠ স্রষ্টার বর্জন",
    core_en: "Rational challenge confronting devotion to the mythological idol Baal while ignoring the Optimal Creator",
    meta_bn: "পাথরের বা ধাতুর তৈরি তথাকথিত দেবতাকে বৃষ্টির প্রভু মনে করা কত বড় অজ্ঞতা, যেখানে সমগ্র মহাবিশ্ব এক নিখুঁত স্রষ্টার সৃষ্টি!",
    meta_en: "Critique of mythological superstition: deifying localized idols while neglecting the foundational laws of universal cosmogenesis.",
    lexicon: "أَتَدْعُونَ بَعْلًا (a-tad'ūna ba'lan): do you call upon Baal; أَحْسَنَ الْخَالِقِينَ (aḥsana l-khāliqīn): the best of creators."
  },
  127: {
    bn: "কিন্তু তারা তাকে মিথ্যাবাদী আখ্যা দিয়ে প্রত্যাখ্যান করল (ফাকাযযাবূহু - fa-kadhdhabūh); ফলে নিশ্চয়ই তাদেরকে অমোঘ শাস্তির বলয়ে জোরপূর্বক উপস্থিত করা হবে (ফা-ইন্নাহুম লামুহদ্বারূন - fa-innahum la-muḥḍarūn)।",
    en: "Yet they repudiated him as a liar; therefore they shall undeniably be forcibly remanded into severe systemic retribution.",
    core_bn: "ইলিয়াসের প্রত্যাখ্যান ও শাস্তির আদালতে উপস্থিতি",
    core_en: "Repudiation of Elijah resulting in forced judicial containment and retributive prosecution",
    meta_bn: "যুক্তি ও সত্যকে উপেক্ষা করে কুসংস্কার আঁকড়ে ধরার পরিণতি হলো মহাজাগতিক আদালতের কঠোর শাস্তি।",
    meta_en: "Rejection of empirical ethical warnings terminates in mandatory judicial containment under retributive laws.",
    lexicon: "فَكَذَّبُوهُ: so they denied him; لَمُحْضَرُونَ: surely to be brought/remanded."
  },
  129: {
    bn: "এবং আমরা পরবর্তী মানবপ্রজন্মসমূহের মাঝে তার স্মৃতির গৌরবময় ঐতিহ্য সংরক্ষণ করেছি (তারাখনা 'আলাইহি ফিল আখিরীন - taraknā 'alayhi fī l-ākhirīn)।",
    en: "And We preserved his honorable remembrance and historical legacy among subsequent generations.",
    core_bn: "পরবর্তী প্রজন্মের মাঝে ইলিয়াসের স্মৃতি সংরক্ষণ",
    core_en: "Enduring historical preservation of Elijah's steadfast struggle across subsequent civilizational epochs",
    meta_bn: "মিথ্যা উপাস্যের বিরুদ্ধে নির্ভীকভাবে লড়াই করা ইলিয়াসের নাম চিরকাল ইতিহাসের পাতায় উজ্জ্বল হয়ে আছে।",
    meta_en: "Systemic memory safeguards the ideological footprint of reformers who fearlessly challenged state idolatry.",
    lexicon: "تَرَكْنَا عَلَيْهِ فِي الْآخِرِينَ: We left for him among later generations."
  },
  130: {
    bn: "ইলিয়াস ও তার সত্যনিষ্ঠ অনুসারীদের ওপর চিরন্তন শান্তি, নিরাপত্তা ও মর্যাদা বর্ষিত হোক (সালামুন 'আলা ইল-ইয়াসীন - salāmun 'alā il-yāsīn)।",
    en: "'Peace, universal harmony, and eternal safety be upon Elijah and his faithful adherents!'",
    core_bn: "ইলিয়াস ও তাঁর অনুসারীদের ওপর চিরন্তন শান্তির ঘোষণা",
    core_en: "Universal cosmic benediction conferring perpetual peace and safety upon Elijah and his ideological successors",
    meta_bn: "স্রষ্টার পক্ষ থেকে এই শান্তিবার্তা সত্যের পথে অবিচল সংগ্রামীদের জন্য অনন্ত সম্মানের প্রতীক।",
    meta_en: "Cosmic peace (Salam) establishes Elijah as an invariant moral anchor against cultural corruption.",
    lexicon: "سَلَامٌ عَلَىٰ إِلْ يَاسِينَ: peace be upon Ilyasin/Elijah and his followers."
  },
  131: {
    bn: "নিশ্চয়ই আমরা এভাবেই গঠনমূলক সৎকর্মশীল ও নিষ্ঠাবানদের (আল-মুহসিনীন - al-muḥsinīn) সর্বোত্তম পুরস্কৃত করে থাকি।",
    en: "Indeed, thus do We reward the dedicated agents of moral and operational excellence.",
    core_bn: "সৎকর্মশীলদের প্রতিদানের ধারাবাহিক নিয়ম",
    core_en: "Mathematical invariance of compounding rewards dedicated to agents of moral excellence",
    meta_bn: "যাঁরা সমাজের কুসংস্কার দূর করতে আত্মনিয়োগ করেন, মহাবিশ্বের নিয়মে তাঁদের মর্যাদা স্থায়ী ও অবিনশ্বর।",
    meta_en: "Systemic remuneration guarantees that courageous civilizational reform is eternally rewarded.",
    lexicon: "نَجْزِي الْمُحْسِنِينَ: We reward the doers of good."
  },
  132: {
    bn: "নিশ্চয়ই সে ছিল আমাদের পরম নিষ্ঠাবান ও সত্যেVerified বিশ্বাসী দাসদের অন্তর্ভুক্ত (মিন 'ইবাদিনাল মু'মিনীন - min 'ibādinā l-mu'minīn)।",
    en: "Indeed, he was authentically among Our devoted servants anchored in verified conviction.",
    core_bn: "বিশ্বস্ত ও নিবেদিত বান্দা হিসেবে ইলিয়াসের মর্যাদা",
    core_en: "Supreme certification of Elijah's identity as a verified servant anchored in cognitive fidelity",
    meta_bn: "একনিষ্ঠ বিশ্বাস ও অটল সাহসই ছিল ইলিয়াস (আঃ)-এর নবুওয়াতী জীবনের মূল ভিত্তি।",
    meta_en: "Verified conviction provides absolute cognitive stability against the psychological pressure of mass conformity.",
    lexicon: "مِنْ عِبَادِنَا الْمُؤْمِنِينَ: of Our believing servants."
  },
  133: {
    bn: "আর নিশ্চয়ই লূতও ছিল সত্যের প্রেরিত রাসূলদের অন্যতম (লা-মিনাল মুরসালীন - la-mina l-mursalīn)।",
    en: "And undeniably, Lot was authentically among the designated universal messengers.",
    core_bn: "লূতের রাসূল হিসেবে নিশ্চিত স্বীকৃতি",
    core_en: "Official confirmation of Lot's prophetic mission confronting severe civilizational deviance",
    meta_bn: "লূত (আঃ) ছিলেন একটি চরম নৈতিকভাবে অবক্ষয়িত সমাজে প্রাকৃতিক জৈবিক ভারসাম্য ও শালীনতা প্রতিষ্ঠার বার্তাবাহক।",
    meta_en: "Lot represents the critical intervention of moral hygiene against systemic biological and psychosocial degradation.",
    lexicon: "وَإِنَّ لُوطًا: and indeed Lot; لَمِنَ الْمُرْسَلِينَ: surely of the messengers."
  },
  134: {
    bn: "যখন আমরা তাকে এবং তার পরিবারবর্গকে সম্মিলিতভাবে নিরাপদে উদ্ধার করেছিলাম (নাজ্জায়নাহু ওয়া আহলাহু আজমা'ঈন - najjaynāhu wa-ahlahu ajma'īn),",
    en: "When We safely delivered him and his entire household in collective rescue telemetry,",
    core_bn: "লূত ও তাঁর পরিবারের সম্মিলিত উদ্ধার",
    core_en: "Extraction telemetry securing Lot and the aligned members of his family prior to geological impact",
    meta_bn: "প্রাকৃতিক বিপর্যয়ের ঠিক পূর্বমুহূর্তে সত্যনিষ্ঠ পরিবারকে নিরাপদে সরিয়ে নেওয়া এক সুপরিকল্পিত মহাজাগতিক উদ্ধার অভিযান।",
    meta_en: "Timely spatial extraction evacuated aligned human agents immediately prior to cataclysmic phase collapse.",
    lexicon: "نَجَّيْنَاهُ وَأَهْلَهُ أَجْمَعِينَ: We rescued him and his family all together."
  },
  135: {
    bn: "কেবল এক বৃদ্ধা নারী ছাড়া, যে পশ্চাতে থেকে ধ্বংসপ্রাপ্তদের অন্তর্ভুক্ত হয়েছিল (ইল্লা 'আজূযান ফিল গাবিরীন - illā 'ajūzan fī l-ghābirīn)।",
    en: "Except for an elderly woman who remained behind among those who were utterly destroyed.",
    core_bn: "অসৎ সঙ্গে থেকে বৃদ্ধা স্ত্রীর ধ্বংসপ্রাপ্তি",
    core_en: "Exclusion of Lot's complicit wife from rescue, sealing her fate among the destroyed demographic",
    meta_bn: "নবীর স্ত্রী হলেও নিজের অসৎ চিন্তাভাবনা ও অপরাধের প্রতি সহমর্মিতা তাকে শাস্তির হাত থেকে বাঁচাতে পারেনি।",
    meta_en: "Kinship with prophetic leaders provides zero protection against retribution when an individual aligns with systemic corruption.",
    lexicon: "عَجُوزًا فِي الْغَابِرِينَ (ajūzan fī l-ghābirīn): an old woman among those who remained behind/destroyed."
  },
  136: {
    bn: "অতঃপর আমরা অন্য সকল সত্যপ্রত্যাখ্যানকারী অপরাধীদের সম্পূর্ণ চূর্ণবিচূর্ণ করে ধ্বংস করে দিলাম (দাম্মারনা-ল আখরীন - dammarnā l-ākharīn)।",
    en: "Then We utterly shattered and pulverized all the remaining defiant transgressors in terminal ruin.",
    core_bn: "অপরাধী জনপদের সম্পূর্ণ চূর্ণবিচূর্ণ ধ্বংস",
    core_en: "Geological and thermal pulverization annihilating the remaining corrupt civilization",
    meta_bn: "সিসমিক ধ্বংস ও উল্কাপাতের মতো ভূতাত্ত্বিক দুর্যোগ সদোম ও গোমোরাহ শহরকে চিরতরে ভূগর্ভে তলিয়ে দিয়েছিল।",
    meta_en: "Catastrophic geological fault rupture and pyrolytic impacts permanently wiped out the degenerate urban matrix.",
    lexicon: "دَمَّرْنَا الْآخَرِينَ (dammarnā l-ākharīn): We destroyed/pulverized the others."
  },
  137: {
    bn: "আর তোমরা তো তোমাদের বাণিজ্যযাত্রায় প্রত্যুষেই তাদের সেই ধ্বংসাবশেষের পাশ দিয়ে অতিক্রম করে থাকো (মুসবিহীন - muṣbiḥīn),",
    en: "And indeed, you pass by their desolate archaeological ruins during your morning travel stages,",
    core_bn: "প্রভাতে ধ্বংসাবশেষের পাশ দিয়ে অতিক্রমের ঐতিহাসিক সাক্ষ্য",
    core_en: "Empirical transit through visible archeological ruins of the destroyed civilization during diurnal morning journeys",
    meta_bn: "মৃত সাগরের (Dead Sea) তীরবর্তী এই ঐতিহাসিক ধ্বংসস্তূপ আরবের বণিকরা নিজেদের চোখে দেখত, যা তাদের জন্য বাস্তব শিক্ষা ছিল।",
    meta_en: "Archeological visibility along active caravan trade routes provides recurrent observational reminders of systemic collapse.",
    lexicon: "تَمُرُّونَ عَلَيْهِم: you pass by them; مُّصْبِحِينَ (muṣbiḥīn): in the morning."
  },
  138: {
    bn: "এবং রাতের বেলাতেও; তবুও কি তোমরা তোমাদের বিচারবুদ্ধি ও প্রজ্ঞা প্রয়োগ করবে না (আফালা তা'ক্বিলূন - afalā ta'qilūn)?",
    en: "And by night as well; will you not then employ your analytical intellect to draw objective conclusions?",
    core_bn: "রাত ও দিনে ধ্বংসাবশেষ দেখে জ্ঞান অর্জনের আহ্বান",
    core_en: "Urgent demand for cognitive reflection based on continuous observational contact with ruins day and night",
    meta_bn: "চোখের সামনে বাস্তব ঐতিহাসিক প্রমাণ থাকা সত্ত্বেও যারা শিক্ষা নেয় না, তাদের বিবেক ও বুদ্ধি অকার্যকর হয়ে পড়েছে।",
    meta_en: "Repeated empirical observation of ruins demands logical Bayesian updating regarding the consequences of societal corruption.",
    lexicon: "وَبِاللَّيْلِ: and by night; أَفَلَا تَعْقِلُونَ: will you not then reason?"
  },
  139: {
    bn: "আর নিশ্চয়ই ইউনুসও ছিল সত্যের প্রেরিত রাসূলদের অন্যতম (লা-মিনাল মুরসালীন - la-mina l-mursalīn)।",
    en: "And undeniably, Jonah was authentically among the designated universal messengers.",
    core_bn: "ইউনুসের রাসূল হিসেবে নিশ্চিত স্বীকৃতি",
    core_en: "Authentication of Jonah's prophetic mandate within the universal lineage of truth-bearers",
    meta_bn: "ইউনুস (আঃ)-এর ঘটনা মানুষের অধৈর্যতা, শিক্ষা এবং চরম সংকটে তাওবার এক অনন্য মনস্তাত্ত্বিক ও ঐতিহাসিক নিদর্শন।",
    meta_en: "Jonah's mission encapsulates psychological impatience, systemic correction, and profound restorative redemption.",
    lexicon: "وَإِنَّ يُونُسَ: and indeed Jonah; لَمِنَ الْمُرْسَلِينَ: surely of the messengers."
  },
  140: {
    bn: "যখন সে দায়িত্ব থেকে ক্ষুব্ধ হয়ে পালিয়ে পূর্ণ বোঝাইকৃত এক জলযানের দিকে ছুটে গিয়েছিল (ইয আবাগ্বা ইলাল ফুলকিল মাশহূন - idh abaqa ila l-fulki l-mash-ḥūn)।",
    en: "When he precipitously departed toward the fully laden maritime vessel, behaving like a fleeing captive.",
    core_bn: "বোঝাইকৃত জাহাজে ইউনুসের পলায়ন",
    core_en: "Unauthorized hasty departure boarding an overburdened ship subjected to hydrodynamic instability",
    meta_bn: "অনুমতি ছাড়া নিজের দায়িত্বস্থান ত্যাগ করা একজন নেতার জন্য অনুচিত ছিল; তিনি অতিরিক্ত ভারাক্রান্ত জাহাজে চড়ে বসেন।",
    meta_en: "Dereliction of operational station without divine authorization precipitated extreme logistical and marine peril.",
    lexicon: "أَبَقَ (abaqa): fled like an escaped slave; إِلَى الْفُلْكِ الْمَشْحُونِ: to the fully laden ship."
  },
  141: {
    bn: "অতঃপর জাহাজের ভারসাম্য রক্ষার জন্য সে লটারিতে অংশ নিল (ফাসাহামা - fa-sāhama), আর সে লটারিতে পরাভূতদের বা নিপতিতদের অন্তর্ভুক্ত হলো (ফা-কানা মিনাল মুদহাদ্বীন - fa-kāna mina l-mud-ḥaḍīn)।",
    en: "Then he participated in the casting of lots to lighten the vessel, and he emerged among the compromised losers to be cast overboard.",
    core_bn: "জাহাজের ভারসাম্য রক্ষায় লটারি ও ইউনুসের পরাজয়",
    core_en: "Stochastic casting of lots to manage maritime emergency ballast, resulting in Jonah being designated for ejection",
    meta_bn: "ঝড়ের মুখে জাহাজের ভার কমাতে লটারির মাধ্যমে মানুষ বেছে নেওয়া প্রাচীন নৌ-নিরাপত্তা ব্যবস্থার একটি প্রচলিত রীতি ছিল।",
    meta_en: "Stochastic lot allocation resolved emergency ballast reduction during critical hydrodynamic turbulence, isolating Jonah as the ejecta.",
    lexicon: "فَسَاهَمَ (fa-sāhama): so he cast lots; الْمُدْحَضِينَ (al-mud-ḥaḍīn): the rebutted/losers."
  }
};

let count = 0;
for (const ayah of surah.ayahs) {
  if (updates[ayah.ayah]) {
    const u = updates[ayah.ayah];
    ayah.modern_translation_bn = u.bn;
    ayah.modern_translation_en = u.en;
    if (u.core_bn) ayah.core_meaning_bn = u.core_bn;
    if (u.core_en) ayah.core_meaning_en = u.core_en;
    if (u.meta_bn) ayah.meta_bn = u.meta_bn;
    if (u.meta_en) ayah.meta_en = u.meta_en;
    if (u.lexicon) {
      ayah.lexicon_modern_notes = u.lexicon;
    }
    if (!ayah.metadata) ayah.metadata = {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 37 (Part 3).`);

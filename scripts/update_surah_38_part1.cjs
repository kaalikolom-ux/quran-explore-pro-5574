const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/38.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  3: {
    bn: "তাদের পূর্বে আমরা কত মানবসভ্যতাকে বিলুপ্ত করে দিয়েছি; অবশেষে যখন মহাবিপর্যয় নেমে আসল তখন তারা আর্তনাদ করে পরিত্রাণ চেয়েছিল (ফানা-দাও - fa-nādaw), কিন্তু তখন পলায়ন বা আত্মরক্ষার আর বিন্দুমাত্র সময় বা সুযোগ ছিল না (ওয়া লা-তা হীনা মানাস - wa-lāta ḥīna manāṣ)।",
    en: "How many an ancient civilization did We annihilate before them; at last they cried out in desperate anguish for deliverance, but there remained zero time for escape.",
    core_bn: "বিলুপ্ত প্রাচীন সভ্যতা ও বিলম্বিত আর্তনাদের অসারতা",
    core_en: "Historical annihilation of past civilizations and the absolute futility of delayed pleas once catastrophe strikes",
    meta_bn: "প্রাকৃতিক বিপর্যয়ের মোক্ষম মুহূর্তে আর্তচিৎকার কোনো কাজে আসে না; সময় থাকতেই প্রস্তুতি ও নৈতিক সংশোধন নেওয়া আবশ্যক।",
    meta_en: "Zero-latency catastrophic thresholds eliminate all possibility of evasive maneuvering or retroactive mitigation.",
    lexicon: "فَنَادَوا (fa-nādaw): so they called out; وَلَاتَ حِينَ مَنَاصٍ (wa-lāta ḥīna manāṣ): but it was not the time for escape."
  },
  5: {
    bn: "সে কি আমাদের সমস্ত বহুমুখী উপাস্যকে একত্রিত করে এক একক উপাস্যে রূপান্তর করে ফেলেছে (আজা'আলাল আলিহাতা ইলাহাও ওয়াহিদা - a-ja'ala l-ālihata ilāhaw wāḥidā)? নিশ্চয়ই এ এক পরম অদ্ভুত ও অভাবনীয় দাবি!'",
    en: "'Has he condensed all diverse deities into One Absolute Singular God? Surely, this is an extraordinary, astounding paradigm shift!'",
    core_bn: "বহুত্ববাদ বনাম একক স্রষ্টার অখণ্ড বিধান",
    core_en: "Reactionary shock confronting the scientific unification of diverse mythological deities into a Singular Cosmic Source",
    meta_bn: "প্রকৃতির সমস্ত শক্তির মূলে যে এক অভিন্ন মহাজাগতিক সূত্র কাজ করে, প্রাচীন পৌত্তলিকদের সংকীর্ণ মস্তিষ্কে তা অবিশ্বাস্য মনে হতো।",
    meta_en: "Monotheistic unification consolidates fragmented mythological forces into an elegant, singular universal field equation.",
    lexicon: "أَجَعَلَ الْآلِهَةَ: has he made the gods; إِلَٰهًا وَاحِدًا: one God; شَيْءٌ عُجَابٌ (shay'un 'ujāb): an astounding thing."
  },
  6: {
    bn: "এবং তাদের সুবিধাভোগী নেতৃবৃন্দ প্রস্থান করে বলতে লাগল: 'তোমরা চলে যাও এবং অবিচল নিষ্ঠার সাথে তোমাদের ঐতিহ্যবাহী দেব-দেবীদের উপাসনায় দৃঢ়ভাবে লেগে থাকো (ইসসিরূ 'আলা আলিহাতিকুম - iṣbirū 'alā ālihatikum); নিশ্চয়ই এই আন্দোলনের পেছনে এক গোপন কায়েমি স্বার্থ নিহিত রয়েছে (ইন্না হাযা লাশাই'উইঁ ইউরাদ - inna hādhā la-shay'uy yurād)।'",
    en: "And their political chieftains departed, advising: 'Walk away and remain stubbornly devoted to your deities! Indeed, there is a hidden power-seeking agenda behind this movement!'",
    core_bn: "কায়েমি স্বার্থান্বেষী নেতাদের প্ররোচনা ও চক্রান্তের অভিযোগ",
    core_en: "Reactionary elite propaganda weaponizing conspiracy theories to protect their socio-religious monopolies",
    meta_bn: "সংস্কারের বিরুদ্ধে কায়েমি স্বার্থবাদী দল সবসময় দাবি করে যে এর পেছনে অন্য কোনো স্বার্থ আছে, যাতে সাধারণ মানুষ সত্য থেকে দূরে থাকে।",
    meta_en: "Entrenched oligarchs protect rent-seeking status quos by defaming ethical reformers with fabricated ulterior motives.",
    lexicon: "اصْبِرُوا عَلَىٰ آلِهَتِكُمْ: remain steadfast upon your gods; لَشَيْءٌ يُرَادُ (la-shay'un yurād): surely a thing intended/plotted."
  },
  7: {
    bn: "'আমরা আমাদের নিকট অতীতের প্রচলিত ধর্মীয় মতবাদসমূহে এমন কোনো কথা শুনিনি (মা সামি'না বিহাযা ফিল মিল্লাতিল আখিরাহ - mā sami'nā bi-hādhā fī l-millati l-ākhirah); এটি একটি মনগড়া অভিনব আবিষ্কার ছাড়া আর কিছুই নয় (ইন হাযা ইল্লাখ তিলাক্ব - in hādhā illā khtilāq)।'",
    en: "'We never heard of this monotheistic principle in the latest conventional ancestral doctrines; this is nothing but a fabricated contrivance!'",
    core_bn: "ঐতিহ্যের দোহাই দিয়ে নতুন সত্যের অস্বীকৃতি",
    core_en: "Conservative bias rejecting empirical truth simply because it diverges from recent cultural traditions",
    meta_bn: "অতীতে শুনিনি বলেই কোনো বৈজ্ঞানিক সত্য মিথ্যা হয়ে যায় না; ঐতিহ্যের অন্ধ অনুকরণ সত্য উদ্ঘাটনের পথে বিরাট বাধা।",
    meta_en: "Traditionalist inertia mistakes familiar precedent for truth, dismissing novel empirical frameworks as fabricated novelty.",
    lexicon: "فِي الْمِلَّةِ الْآخِرَةِ (fī l-millati l-ākhirah): in the latest religion/tradition; اخْتِلَاقٌ (ikhtilāq): fabrication/invention."
  },
  8: {
    bn: "'আমাদের এত বড় বড় প্রভাবশালী মানুষের মধ্য থেকে কি কেবল তার ওপরই এই বিশেষ ঐশী বাণী অবতীর্ণ হলো (আ'উনযিলা 'আলাইহিয যিকর - a-unzila 'alayhi dh-dhikru)?' মূলত তারা আমার প্রেরিত বিজ্ঞানসম্মত স্মারকের বিষয়েই গভীর সংশয়ে নিমজ্জিত; কারণ তারা এখনো আমার বাস্তব শাস্তির স্বাদ আস্বাদন করেনি (লাম্মা ইয়াযূক্বূ 'আযাব - lammā yadhūqū 'adhāb)।",
    en: "'Has the divine reminder been transmitted specifically unto him from among all of us?' Rather, they are in skeptical doubt regarding My empirical message; for they have not yet tasted My punitive retribution!",
    core_bn: "মর্যাদাগত ঈর্ষা ও শাস্তির মুখোমুখি না হওয়ার অসচেতনতা",
    core_en: "Status-driven envy questioning prophetic selection, masked by complacency due to lack of immediate negative feedback",
    meta_bn: "মানুষ ভাবে ক্ষমতার অধিকারী না হলে কেউ সত্যের পথপ্রদর্শক হতে পারে না; এই অহংকারই তাদের সত্য গ্রহণ করতে দেয় না।",
    meta_en: "Status anxiety drives rejection of guidance from non-elites; lack of immediate systemic penalty fosters dangerous complacency.",
    lexicon: "أَأُنزِلَ عَلَيْهِ الذِّكْرُ: was the reminder sent down upon him; لَمَّا يَذُوقُوا عَذَابِ: they have not yet tasted My punishment."
  },
  9: {
    bn: "তবে কি তাদের নিয়ন্ত্রণে রয়েছে তোমার মহিমান্বিত প্রতিপালকের রহমতের অফুরন্ত ভাণ্ডার (খাযা'ইনু রাহমাতি রাব্বিকা - khazā'inu raḥmati rabbika)—যিনি মহাপরাক্রমশালী অজেয় (আল-আযীয - al-'azīz) এবং পরম অবারিত দাতা (আল-ওয়াহহাব - al-wahhāb)?",
    en: "Or do they possess the sovereign treasuries of the cosmic mercy of your Sustainer—the Almighty in Power, the Unconditional Boundless Bestower?",
    core_bn: "স্রষ্টার অফুরন্ত ভাণ্ডার ও একচ্ছত্র অনুদান",
    core_en: "Rhetorical challenge exposing human zero-ownership over universal resources and divine grace",
    meta_bn: "মহাবিশ্বের কোনো সম্পদ বা জ্ঞানের মালিকানা মানুষের হাতে নেই; পরম দাতা নিজের প্রজ্ঞায় যাকে ইচ্ছা সত্যের দিশা দান করেন।",
    meta_en: "Universal resource distribution and informational transmission are under the exclusive control of the absolute Causality.",
    lexicon: "خَزَائِنُ رَحْمَةِ رَبِّكَ (khazā'inu raḥmati rabbik): treasuries of mercy of your Lord; الْعَزِيزِ الْوَهَّابِ: the Almighty, Bestower."
  },
  12: {
    bn: "তাদের পূর্বেও সত্যকে অস্বীকার করেছিল নূহের সম্প্রদায়, 'আদ জাতি এবং সুবিশাল স্থাপত্য ও কীলক বা পিরামিডধারী পরাক্রমশালী ফেরাউন (ফির'আওনু যুল আওতাদ - fir'awnu dhu l-awtād);",
    en: "Before them the truth was rejected by the community of Noah, the civilization of 'Ad, and Pharaoh of the monumental stakes and pyramids;",
    core_bn: "ঐতিহাসিক পরাক্রমশালী জাতিসমূহের সত্যপ্রত্যাখ্যান",
    core_en: "Historical catalog of peak engineering civilizations that rejected truth: Noah, 'Ad, and Pharaoh of monumental structures",
    meta_bn: "পিরামিড ও বিশাল স্তম্ভের নির্মাতা ফেরাউন বা পরাক্রমশালী 'আদ জাতিও তাদের প্রযুক্তির অহংকারে সত্যকে অস্বীকার করেছিল।",
    meta_en: "Technological and architectural monuments provided zero structural resilience against civilizational collapse once ethical coherence failed.",
    lexicon: "فِرْعَوْنُ ذُو الْأَوْتَادِ (fir'awnu dhu l-awtād): Pharaoh of the stakes/monuments/pyramids."
  },
  13: {
    bn: "এবং ছামূদ জাতি, লূতের সম্প্রদায় এবং সুনিবিড় অরণ্যবাসী আইকার অধিবাসীরা (আসহাবুল আইকাহ - aṣḥābu l-aykah); এরাই ছিল সত্যবিরোধী জোটবদ্ধ শক্তি (আল-আহযাব - al-aḥzāb)।",
    en: "And the civilization of Thamud, the community of Lot, and the dwellers of the lush wooded vales (Aykah); these constituted the allied reactionary factions.",
    core_bn: "ঐতিহাসিক বিরোধী জোট ও তাদের পতন",
    core_en: "Recapitulation of ancient reactionary confederations uniting against moral reform",
    meta_bn: "প্রকৃতির প্রাচুর্য পেয়েও যারা সীমালঙ্ঘন করেছিল, সেই অতীত জোটগুলো নিজেদের তৈরি দুর্নীতির ভারেই ধ্বংস হয়েছিল।",
    meta_en: "Historical confederacies of corruption consistently meet systemic collapse regardless of environmental wealth.",
    lexicon: "أَصْحَابُ الْأَيْكَةِ (aṣḥābu l-aykah): companions of the thicket; الْأَحْزَابُ (al-aḥzāb): the confederates."
  },
  14: {
    bn: "এদের প্রত্যেকেই সত্যের প্রেরিত রাসূলদের মিথ্যাবাদী আখ্যা দিয়েছিল (কুল্লুন ইল্লা কাযযাবার রুসুল - kullun illā kadhdhaba r-rusul); ফলে আমার ন্যায়সঙ্গত প্রতিবিধান ও ধ্বংস তাদের ওপর অবধারিতভাবে বাস্তবায়িত হয়েছিল (ফাহাক্বক্বা 'ইক্বাব - fa-ḥaqqa 'iqāb)।",
    en: "Every single one of them repudiated the messengers as liars; therefore My inevitable retributive correction was validated upon them.",
    core_bn: "রাসূলদের প্রত্যাখ্যান এবং অবধারিত প্রতিবিধান",
    core_en: "Universal systemic validation of punitive feedback following active repudiation of prophetic risk alerts",
    meta_bn: "যখন সমাজ সামগ্রিকভাবে সত্যের সংকেতকে অগ্রাহ্য করে, তখন প্রাকৃতিক নিয়মের শাস্তি তাদের ওপর নেমে আসা অবশ্যম্ভাবী।",
    meta_en: "Consistent violation of evolutionary ethical parameters deterministically activates restorative feedback.",
    lexicon: "كَذَّبَ الرُّسُلَ: denied the messengers; فَحَقَّ عِقَابِ (fa-ḥaqqa 'iqāb): so justified was My retribution."
  },
  15: {
    bn: "আর এরাও কেবল এক একক ও প্রচণ্ড মহাজাগতিক শব্দতরঙ্গ বা বিস্ফোরণেরই অপেক্ষা করছে (সাইহাতাও ওয়াহিদা - ṣayḥataw wāḥidah), যা নেমে এলে কোনো বিরতি বা পুনরাবৃত্তির প্রয়োজন হবে না (মা লাহা মিন ফাওয়াক্ব - mā lahā min fawāq)।",
    en: "And these present deniers await nothing other than a singular acoustic shockwave, for which there will be zero respite or delay.",
    core_bn: "একক ও অবিরাম প্রলয়ঙ্কর বিস্ফোরণ",
    core_en: "Singular catastrophic acoustic impulse executing total system reset with zero latency or recovery interval",
    meta_bn: "একটি তীব্র শব্দতরঙ্গ বা মহাজাগতিক শকওয়েভই এদের সম্পূর্ণ বিলুপ্ত করার জন্য যথেষ্ট; দ্বিতীয় কোনো সুযোগ থাকবে না।",
    meta_en: "A single critical phase transition triggers irreversible collapse across complex social networks with zero recovery window.",
    lexicon: "صَيْحَةً وَاحِدَةً: a single blast; مَا لَهَا مِن فَوَاقٍ (mā lahā min fawāq): having no delay/pause/respite."
  },
  16: {
    bn: "আর তারা উপহাসচ্ছলে বলে: 'হে আমাদের প্রতিপালক! চূড়ান্ত হিসাব-নিকাশের দিনের আগেই আমাদের শাস্তির হিস্যা আমাদের তাড়াতাড়ি দিয়ে দিন (আজ্বিল লানা ক্বিত্ব-ত্বানা ক্বাবলা ইয়াওমিল হিসাব - 'ajjil lanā qiṭṭanā qabla yawmi l-ḥisāb)!'",
    en: "And they cynically plead: 'Our Sustainer! Expedite for us our share of retribution immediately, prior to the Day of Reckoning!'",
    core_bn: "হিসাবের দিনের পূর্বেই শাস্তি চেয়ে উপহাস",
    core_en: "Cynical demands for accelerated punishment before the appointed cosmic checkpoint",
    meta_bn: "অসচেতন মানুষ বিপদের ভয়াবহতা বুঝতে না পেরে চরম অহংকারে নিজের বিনাশকেই দ্রুত ডেকে আনতে চায়।",
    meta_en: "Severe cognitive deficit manifests as cynical impatience demanding immediate exposure to lethal forces.",
    lexicon: "عَجِّل لَّنَا قِطَّنَا ('ajjil lanā qiṭṭanā): hasten for us our portion/share; يَوْمِ الْحِسَابِ: Day of Reckoning."
  },
  18: {
    bn: "নিশ্চয়ই আমরা পর্বতমালাকে তার অনুগত ও বশীভূত করে দিয়েছিলাম—যা তার সাথে অপরাহ্ণে এবং সূর্যোদয়কালে সুর মিলিয়ে মহাজাগতিক পবিত্রতা অনুরণিত করত (ইউসাব্বিহনা বিল-'আশিইয়ি ওয়াল ইশরাক্ব - yusabbiḥna bi-l-'ashiyyi wa-l-ishrāq)।",
    en: "Indeed, We subjected the colossal mountain ranges to resonate with him, harmonically glorifying cosmic perfection at twilight and radiant sunrise.",
    core_bn: "পর্বতমালা দ্বারা সকাল-সন্ধ্যায় মহাজাগতিক পবিত্রতার অনুরণন",
    core_en: "Acoustic and vibrational harmonic resonance between geological mountain formations and liturgical glorification during diurnal transitions",
    meta_bn: "প্রকৃতির পর্বতমালা ও ভূমিরূপ নিজস্ব কম্পাঙ্কে স্রষ্টার মহিমা ঘোষণা করে; দাউদ (আঃ)-এর সুর প্রকৃতির এই কম্পনের সাথে নিখুঁতভাবে মিলে যেত।",
    meta_en: "Harmonic acoustic coupling between human vocalization and topographical geomorphology during twilight and dawn boundaries.",
    lexicon: "سَخَّرْنَا الْجِبَالَ: We subjected the mountains; يُسَبِّحْنَ (yusabbiḥna): they glorify; بِالْعَشِيِّ وَالْإِشْرَاقِ: at evening and sunrise."
  },
  21: {
    bn: "আর তোমার কাছে কি সেই বাদী-বিবাদীদের বিতর্কিত আইনি ঘটনার সংবাদ পৌঁছেছে (নাবা'উল খাসম - naba'u l-khasm), যখন তারা প্রাচীর টপকে নির্জন ইবাদতগাহের ভেতরে প্রবেশ করেছিল (তাসাওওয়ারুল মিহরাব - tasawwaru l-miḥrāb)?",
    en: "And has there arrived unto you the telemetry of the legal disputants, when they scaled the boundary wall directly into the private judicial chamber?",
    core_bn: "বিচারকক্ষে বাদী-বিবাদীদের আকস্মিক উপস্থিতি ও বিচারিক ঘটনা",
    core_en: "Unexpected physical infiltration of the private judicial sanctuary by two litigating parties demanding urgent arbitration",
    meta_bn: "একজন দূরদর্শী বিচারককে যে কোনো সময় অনাহুতভাবে কঠিন ও জটিল আইনি সমস্যার নিরপেক্ষ ফয়সালা দেওয়ার জন্য প্রস্তুত থাকতে হয়।",
    meta_en: "Judicial integrity requires objective cognitive presence even when litigants breach procedural protocols to present conflict.",
    lexicon: "نَبَأُ الْخَصْمِ (naba'u l-khasm): news of the disputants; تَسَوَّرُوا الْمِحْرَابَ: they scaled the chamber wall."
  },
  22: {
    bn: "যখন তারা দাউদের সামনে উপস্থিত হলো, তখন সে আকস্মিক উপস্থিতিতে শঙ্কিত হয়ে পড়ল; তারা বলল: 'ভয় পাবেন না; আমরা দুজন বিবদমান পক্ষ—আমাদের একজন অপরজনের ওপর অবিচার ও বাড়াবাড়ি করেছে (বাগ্বা বা'দ্বুনা 'আলা বা'দ্ব - baghā ba'ḍunā 'alā ba'ḍ); অতএব আপনি আমাদের মাঝে সত্য ও ন্যায়ের ভিত্তিতে ফয়সালা করে দিন (ফাহকুম বাইনানা বিল হাক্বক্ব - fahkum baynanā bi-l-ḥaqq), কোনো পক্ষপাত করবেন না (ওয়ালা তুশতিত্ব - wa-lā tushtiṭ) এবং আমাদের সঠিক ভারসাম্যের পথ প্রদর্শন করুন।'",
    en: "When they entered before David, he was startled by them; they pleaded: 'Fear not! We are two litigating parties, one of whom has wronged the other; therefore arbitrate between us with objective truth, do not deviate into bias, and direct us unto the balanced path.'",
    core_bn: "নিরপেক্ষ ও পক্ষপাতহীন বিচারের আবেদন",
    core_en: "Plea for objective, equitable judicial resolution free from prejudice, aimed at restoring systemic balance",
    meta_bn: "বিচারের মূল নীতি হলো পক্ষপাতহীনতা ও বাস্তব প্রমাণের ওপর ভিত্তি করে উভয় পক্ষের বক্তব্য শুনে সত্য মীমাংসা করা।",
    meta_en: "Judicial ethics mandates radical impartiality, strict evidentiary adherence, and zero personal bias in conflict resolution.",
    lexicon: "خَصْمَانِ (khaṣmān): two disputants; فَاحْكُم بَيْنَنَا بِالْحَقِّ: so judge between us with truth; وَلَا تُشْطِطْ (wa-lā tushtiṭ): and do not be unjust/exorbitant."
  },
  23: {
    bn: "'নিশ্চয়ই এ আমার ভাই; তার কাছে রয়েছে নিরানব্বইটি দুম্বা বা মেষী (তিস'উও ওয়া তিস'ঊনা না'জাহ - tis'uw wa-tis'ūna na'jah), আর আমার কাছে রয়েছে মাত্র একটি মেষী; এরপরও সে বলে: ওটিও আমার দায়িত্বে দিয়ে দাও (আকফিলনীহা - akfilnīhā), এবং তর্কে সে আমাকে চূড়ান্ত চাপে পরাভূত করেছে (ওয়া 'আয্যানী ফিল খিত্বাব - wa 'azzanī fī l-khitāb)।'",
    en: "'Indeed, this is my brother; he possesses ninety-nine ewes while I possess only a single ewe; yet he demands: Assign it to my custody, and he aggressively overpowered me in rhetorical negotiation.'",
    core_bn: "সম্পদ দখলের অসম প্রতিযোগিতা ও শোষণের দৃষ্টান্ত",
    core_en: "Economic asymmetry and predatory acquisition: the wealthy party aggressively coercing the marginal owner out of his sole asset",
    meta_bn: "পুঁজিবাদী একচেটিয়া মানসিকতা মানুষকে প্রাচুর্যের মাঝেও দরিদ্রের সামান্য সম্পদটুকু গ্রাস করার লোভ তৈরি করে; এটি সামাজিক অবিচারের চরম রূপ।",
    meta_en: "Monopolistic consolidation drives affluent actors to absorb marginal assets through aggressive asymmetric leverage.",
    lexicon: "تِسْعٌ وَتِسْعُونَ نَعْجَةً: ninety-nine ewes; نَعْجَةٌ وَاحِدَةٌ: one single ewe; عَزَّنِي فِي الْخِطَابِ: he overpowered me in speech."
  },
  24: {
    bn: "দাউদ তৎক্ষণাৎ বলল: 'সে তোমার একমাত্র মেষীটিকে নিজের পালের সাথে যুক্ত করার দাবি করে তোমার প্রতি নিশ্চিত অবিচার করেছে; আর অংশীদার ও ব্যবসায়িক সহযোগীদের অধিকাংশই একে অপরের ওপর বাড়াবাড়ি ও শোষণ করে থাকে (ওয়া ইন্না কাছী্রাম মিনাল খুলাত্বা'ই লাইয়াবগী বা'দ্বুহুম 'আলা বা'দ্ব - wa-inna kathīram mina l-khulaṭā'i la-yabghī ba'ḍuhum 'alā ba'ḍ), কেবল তারা ছাড়া যারা সত্যে ঈমান এনেছে এবং গঠনমূলক সৎকর্ম সম্পাদন করে—আর তাদের সংখ্যা নিতান্তই কম!' এবং দাউদ সচেতনভাবে উপলব্ধি করল যে আমরা মূলত তাকেই এই ঘটনার মাধ্যমে পরীক্ষা করেছি; ফলে সে তার প্রতিপালকের নিকট ক্ষমা প্রার্থনা করল এবং লুটিয়ে পড়ে সিজদায় অবনত হলো এবং অনুতপ্ত চিত্তে ফিরে আসল।",
    en: "David said: 'He has certainly committed injustice against you by demanding your single ewe to be added to his flock. And indeed, the vast majority of partners and associates overstep against one another, except those who integrate verified faith and execute constructive righteous deeds—and how few are they!' And David realized that We had put him to trial; thereupon he sought forgiveness from his Sustainer, fell down in humble prostration, and turned penitently unto Him.",
    core_bn: "ব্যবসায়িক শোষণের সমালোচনা, আত্ম-উপলব্ধি ও ক্ষমা প্রার্থনা",
    core_en: "Judicial critique of economic exploitation among commercial partners, followed by immediate self-awareness of ethical testing and humble prostration",
    meta_bn: "ব্যবসায় অংশীদারদের মাঝে শোষণের প্রবণতা সাধারণ; কিন্তু একজন প্রকৃত বিশ্বাসী দ্রুত নিজের ভুল বুঝতে পেরে বিনম্র চিত্তে স্রষ্টার কাছে ক্ষমা প্রার্থনা করে।",
    meta_en: "Systemic exploitation is prevalent in collective commercial associations; rapid cognitive self-auditing and immediate repentance characterize high-integrity leadership.",
    lexicon: "الْخُلَطَاءِ (al-khulaṭā'): business partners/associates; لَيَبْغِي بَعْضُهُمْ عَلَىٰ بَعْضٍ: they oppress one another; خَرَّ رَاكِعًا: fell down bowing/prostrating."
  },
  25: {
    bn: "অতঃপর আমরা তার সেই ত্রুটি ক্ষমা করে দিলাম (ফা-গাফারনা লাহু যালিক - fa-ghafarnā lahu dhālik); আর নিশ্চয়ই আমাদের সান্নিধ্যে তার জন্য রয়েছে পরম মর্যাদা ও নৈকট্য (যুলফা - zulfā) এবং উৎকৃষ্টতম শুভ পরিণাম (হুসনা মা'আব - ḥusna ma'āb)।",
    en: "So We pardoned that lapse for him; and indeed, for him in Our presence is exalted proximity and the most sublime ultimate sanctuary.",
    core_bn: "ক্ষমা লাভ ও পরম নৈকট্যের মর্যাদা",
    core_en: "Systemic absolution, elevation in cosmic proximity, and guarantee of an optimal terminal sanctuary",
    meta_bn: "ভুল স্বীকার করে অনুতপ্ত হলে মানুষ স্রষ্টার আরও নিকটবর্তী হয়; বিনয় ও আত্মসমর্পণের মাধ্যমেই পরম মর্যাদা অর্জিত হয়।",
    meta_en: "Authentic penitence resets ethical state vectors, elevating the conscious agent into higher informational alignment and proximity.",
    lexicon: "فَغَفَرْنَا لَهُ ذَٰلِكَ: so We forgave him that; لَزُلْفَىٰ (la-zulfā): surely proximity; حُسْنَ مَآبٍ: good/optimal destination."
  },
  28: {
    bn: "তবে কি আমরা সত্যেVerified বিশ্বাসী ও গঠনমূলক সৎকর্মশীলদেরকে (আল্লাযীনা আমানূ ওয়া 'আমিলুস সালিহাত - alladhīna āmanū wa 'amilu ṣ-ṣāliḥāt) পৃথিবীতে বিপর্যয় ও দুর্নীতি সৃষ্টিকারীদের সমতুল্য গণ্য করব (কাল মুফসিদীনা ফিল আরদ্ব - kal-mufsidīna fī l-arḍ)? নাকি আমরা মুত্তাকী ও আত্মসংযমীদেরকে চরম পাপাচারী দুষ্কৃতকারীদের সমান করব (কাল ফুজ্জার - kal-fujjār)?",
    en: "Shall We treat those who attain verified faith and engineer constructive deeds as equal to the systemic corrupters upon the earth? Or shall We equate the self-disciplined conscientiously righteous with the flagrant transgressors?",
    core_bn: "সৎকর্মশীল ও বিপর্যয় সৃষ্টিকারীদের মৌলিক অসমতা",
    core_en: "Fundamental cosmic inequality between constructive builders of order and entropic corrupters of society",
    meta_bn: "যে ব্যক্তি সমাজে শান্তি ও কল্যাণ গড়ে তোলে আর যে সমাজে সন্ত্রাস ও বিশৃঙ্খলা ছড়ায়—উভয়কে সমান মূল্যায়ন করা চরম অন্যায়; মহাবিশ্বের ন্যায়বিচারে তারা কখনোই এক নয়।",
    meta_en: "Cosmic justice fundamentally precludes moral equivalence between agents reducing entropy and those willfully generating systemic ruin.",
    lexicon: "أَمْ نَجْعَلُ: or shall We make; كَالْمُفْسِدِينَ فِي الْأَرْضِ: like corrupters in the earth; كَالْفُجَّارِ: like the wicked/transgressors."
  },
  29: {
    bn: "এ এক বরকতপূর্ণ কল্যাণময় মহাগ্রন্থ (কিতাবুন আনযালনাহু ইলাইকা মুবারাক - kitābun anzalnāhu ilayka mubārak), যা আমরা তোমার প্রতি অবতীর্ণ করেছি—যাতে তারা এর প্রতিটি আয়াতের গভীর অন্তর্নিহিত বিজ্ঞান ও তত্ত্ব নিয়ে গবেষণা করে (লি-য়াদ্দাব্বারূ আয়াতিহ - li-yaddabbarū āyātih), এবং যাতে তীক্ষ্ণ প্রজ্ঞাবান ও চিন্তাশীল মানুষেরা তা থেকে গভীর উপলব্ধি অর্জন করে (ওয়া লি-ইয়াতাযাক্কারা উলুল আলবাব - wa li-yatadhakkara ulu l-albāb)।",
    en: "This is a profoundly blessed Scripture We have transmitted unto you, so that they may deeply investigate and analytically ponder its empirical verses, and that those endowed with critical cognitive intellect may derive profound insight.",
    core_bn: "কুরআনের আয়াত নিয়ে গভীর গবেষণা ও প্রজ্ঞাবানদের উপলব্ধি",
    core_en: "Divine mandate for rigorous analytical reflection (Tadabbur) upon Quranic verses by minds equipped with critical intellect",
    meta_bn: "কুরআন কেবল অন্ধ তেলাওয়াতের গ্রন্থ নয়; এর প্রতিটি শব্দের অন্তর্নিহিত বৈজ্ঞানিক, দার্শনিক ও নৈতিক সত্যকে গবেষণাগারের মতো গভীরভাবে অনুধাবন করাই এর মূল দাবি।",
    meta_en: "The Quran structurally mandates empirical and philosophical contemplation (Tadabbur), framing its verses as dynamic objects of scientific analysis.",
    lexicon: "كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ: a Book We sent down to you, blessed; لِّيَدَّبَّرُوا آيَاتِهِ: that they may ponder its verses; أُولُو الْأَلْبَابِ (ulu l-albāb): people of deep intellect."
  },
  31: {
    bn: "স্মরণ করো, যখন বৈকালিক সময়ে তার সম্মুখে সুপ্রশিক্ষিত ও দ্রুতগামী তেজস্বী অশ্বসমূহকে সারিবদ্ধভাবে প্রদর্শন করা হয়েছিল (আস-সাফিনা-তুল জিয়াদ - aṣ-ṣāfinātu l-jiyād)।",
    en: "Remember when there were displayed before him in the afternoon refined, thoroughbred steeds standing poised on three legs, swift in dynamic motion.",
    core_bn: "সুপ্রশিক্ষিত দ্রুতগামী অশ্ব প্রদর্শন",
    core_en: "Military logistics review: parade of elite, high-velocity thoroughbred cavalry steeds in the afternoon",
    meta_bn: "প্রতিরক্ষা ও দ্রুত যোগাযোগের জন্য উন্নত জাতের ঘোড়া সংরক্ষণ প্রাচীন রাষ্ট্রের সামরিক ও পরিবহন প্রকৌশলের মূল ভিত্তি ছিল।",
    meta_en: "Elite cavalry logistics and equine breeding constituted strategic defense infrastructure in antiquity.",
    lexicon: "بِالْعَشِيِّ (bi-l-'ashiyy): in the afternoon/twilight; الصَّافِنَاتُ الْجِيَادُ (aṣ-ṣāfinātu l-jiyād): thoroughbred swift horses standing poised."
  },
  32: {
    bn: "তখন সে বলেছিল: 'আমি তো আমার প্রতিপালকের স্মরণের লক্ষ্যেই এই উত্তম অশ্বগুলোকে ভালোবেসেছি'—অবশেষে যখন সূর্য দিগন্তের আড়ালে অদৃশ্য হয়ে গেল (তাওয়ারাত বিল হিজাব - tawārat bi-l-ḥijāb)।",
    en: "Then he declared: 'Indeed, I have cherished the love of these noble assets for the purpose of remembering my Sustainer'—until the sun vanished behind the spatial horizon of darkness.",
    core_bn: "স্রষ্টার স্মরণে সম্পদের সদ্ব্যবহার ও সূর্যের অস্তগমন",
    core_en: "Sublimating material assets into vectors of divine remembrance until the solar disc crossed the twilight horizon",
    meta_bn: "প্রতিরক্ষামূলক সম্পদ লালন করা কোনো পার্থিব লোভ নয়, বরং তা সত্যের প্রতিষ্ঠা ও সুরক্ষার জন্য উৎসর্গীকৃত দায়িত্ব।",
    meta_en: "Strategic material investments are aligned with transcendent moral purpose, transforming kinetic defense assets into ethical duty.",
    lexicon: "حُبَّ الْخَيْرِ: love of good/wealth/horses; عَن ذِكْرِ رَبِّي: for remembrance of my Lord; تَوَارَتْ بِالْحِجَابِ: vanished behind the veil/horizon."
  },
  33: {
    bn: "সুলাইমান বলল: 'সেগুলোকে পুনরায় আমার সম্মুখে ফিরিয়ে আনো!' অতঃপর সে স্নেহের সাথে তাদের পদযুগল ও গ্রীবা স্পর্শ ও পরিচর্যা করতে লাগল (ফাত্বাফিক্বা মাসহাম বিসসূক্বি ওয়াল আ'নাক্ব - fa-ṭafiqa mas-ḥam bis-sūqi wa-l-a'nāq)।",
    en: "He ordered: 'Return them to me!' Whereupon he began with affectionate discipline to stroke and examine their legs and slender necks.",
    core_bn: "অশ্বের শারীরবৃত্তীয় যত্ন ও নিবিড় পরিচর্যা",
    core_en: "Hands-on biological inspection and grooming of equine musculature, hocks, and cervical anatomy",
    meta_bn: "সামরিক বাহন ও প্রাণীদের সঠিক শারীরবৃত্তীয় পরিচর্যা ও স্নেহ দেওয়া একজন দূরদর্শী রাষ্ট্রনায়কের দায়িত্বশীলতার পরিচয়।",
    meta_en: "Veterinary inspection and biomechanical maintenance of equine limbs optimize military mobility and operational readiness.",
    lexicon: "رُدُّوهَا عَلَيَّ: return them to me; مَسْحًا بِالسُّوقِ وَالْأَعْنَاقِ: stroking the legs and necks."
  },
  36: {
    bn: "অতঃপর আমরা তার জন্য প্রবল বায়ুপ্রবাহকে অনুগত করে দিলাম (ফা-সাখ্খারনা লাহুর্ রীহ - fa-sakhkharnā lahu r-rīḥ)—যা তার নির্দেশ অনুযায়ী মৃদুমন্দ গতিতে প্রবাহিত হয়ে যেখানে সে পৌঁছাতে চাইত সেখানেই তাকে দ্রুত পৌঁছে দিত (তাজরী বি-আমরিহী রুখা'আন হাইছু আসাব - tajrī bi-amrihī rukhā'an ḥaythu aṣāb)।",
    en: "So We harnessed for him the atmospheric wind current—gliding smoothly and softly by his command wherever he intended to navigate.",
    core_bn: "বায়ুপ্রবাহের বশ্যতা ও দ্রুত নেভিগেশন",
    core_en: "Aeronautical navigation and controlled atmospheric fluid flow executing logistical mandates smoothly",
    meta_bn: "বায়ুবিদ্যার সূত্র এবং বায়ুপ্রবাহকে নৌ-চলাচল ও পরিবহনে কাজে লাগিয়ে সুলাইমান (আঃ) তাঁর বিশাল সাম্রাজ্যকে সংযুক্ত করেছিলেন।",
    meta_en: "Controlled atmospheric fluid mechanics and optimized wind propulsion enabled rapid long-distance geopolitical logistics.",
    lexicon: "فَسَخَّرْنَا لَهُ الرِّيحَ: so We subjected the wind to him; تَجْرِي بِأَمْرِهِ رُخَاءً (rukhā'an): flowing gently by his command; حَيْثُ أَصَابَ: wherever he directed."
  },
  37: {
    bn: "এবং দক্ষ কারিগর জিনদেরকে তার অনুগত করলাম—যাদের মধ্যে ছিল সুদক্ষ স্থপতি-নির্মাতা এবং দক্ষ ডুবুরি (কুল্লা বান্না'ইও ওয়া গাওওয়াস - kulla bannā'iw wa-ghawwāṣ)।",
    en: "And We subjected to him skilled operatives among the jinn—every form of monumental builder and deep-sea aquatic diver.",
    core_bn: "সুদক্ষ স্থপতি ও সমুদ্রের ডুবুরিদের প্রকৌশলগত কাজ",
    core_en: "Deployment of specialized construction engineers for monumental architecture and deep-sea divers for marine resource extraction",
    meta_bn: "স্থপতিদের দিয়ে সুউচ্চ প্রাসাদ নির্মাণ এবং ডুবুরিদের দিয়ে সমুদ্রের তলদেশ থেকে মণি-মুক্তা আহরণ অর্থনৈতিক সমৃদ্ধির উচ্চতর স্তর প্রকাশ করে।",
    meta_en: "Integration of structural civil engineering with specialized underwater marine exploration maximized civilizational productivity.",
    lexicon: "كُلَّ بَنَّاءٍ (kulla bannā'): every builder/architect; غَوَّاصٍ (ghawwāṣ): deep diver."
  },
  38: {
    bn: "এবং আরও অনেককে যারা অবাধ্যতার কারণে শৃঙ্খলে ও লোহার বেড়িতে আবদ্ধ ছিল (মুকাররানীন ফিল আসফাদ - muqarranīna fī l-aṣfād)।",
    en: "And others among them who were restrained in defensive chains and correctional confinements.",
    core_bn: "বিশৃঙ্খলাকারীদের আইনি শৃঙ্খলে আবদ্ধকরণ",
    core_en: "Judicial containment and mechanical quarantine of volatile, subversive forces to secure civil peace",
    meta_bn: "সমাজে যারা বিশৃঙ্খলা সৃষ্টি করতে চায়, কঠোর শৃঙ্খল ও আইনি ব্যবস্থাপনায় তাদের নিয়ন্ত্রণে রাখা সুশাসনের দায়িত্ব।",
    meta_en: "Rigorous security architecture confines chaotic and hostile actors to prevent structural sabotage.",
    lexicon: "مُقَرَّنِينَ فِي الْأَصْفَادِ (muqarranīna fī l-aṣfād): bound together in fetters/shackles."
  },
  39: {
    bn: "(আমরা বললাম): 'এ সবই হচ্ছে আমাদের অবারিত অনুদান (হাযা 'আত্বা'উনা - hādhā 'aṭā'unā); অতএব তুমি যাকে ইচ্ছা মুক্তহস্তে দান করো অথবা নিজের কাছে সংরক্ষণ করো—এর জন্য কোনো হিসাব দিতে হবে না (ফামনুন আও আমসিক বিগাইরি হিসাব - famnun aw amsik bi-ghayri ḥisāb)।'",
    en: "We proclaimed: 'This is Our unconstrained sovereign endowment; therefore distribute generously or withhold as you calibrate—without any restriction or audit.'",
    core_bn: "সীমাহীন ঐশ্বরিক অনুদান ও মুক্ত বণ্টন",
    core_en: "Conferral of unconstrained sovereign resource allocation rights without operational bureaucratic bottleneck",
    meta_bn: "বিশাল সম্পদের অধিকারী হলেও সুলাইমান (আঃ) ন্যায় ও প্রজ্ঞার সাথে তা সমাজের কল্যাণে ব্যবহার করতেন।",
    meta_en: "Absolute trust in righteous administrative stewardship grants discretionary authority over immense resource matrices.",
    lexicon: "هَٰذَا عَطَاؤُنَا: this is Our gift; فَامْنُنْ أَوْ أَمْسِكْ: so bestow or withhold; بِغَيْرِ حِسَابٍ: without account/audit."
  },
  40: {
    bn: "এবং নিশ্চয়ই আমাদের সান্নিধ্যে তার জন্য রয়েছে পরম উচ্চতর মর্যাদা (যুলফা - zulfā) এবং সর্বোত্তম শুভ পরিণতি (হুসনা মা'আব - ḥusna ma'āb)।",
    en: "And undeniably, for him in Our cosmic presence is elevated proximity and the most sublime ultimate sanctuary.",
    core_bn: "সুলাইমানের পরম নৈকট্য ও মহিমান্বিত পরিণতি",
    core_en: "Elevation of Solomon into supreme cosmic proximity and eternal honored sanctuary",
    meta_bn: "পার্থিব অতুলনীয় ক্ষমতার অধিকারী হয়েও যিনি অহংকারমুক্ত থেকে আল্লাহর দাসত্বে অবিচল থাকেন, তিনিই পরম মর্যাদার অধিকারী।",
    meta_en: "Exercising peak geopolitical power without succumbing to megalomania earns the highest tier of cosmic honor.",
    lexicon: "لَزُلْفَىٰ (la-zulfā): surely proximity; حُسْنَ مَآبٍ: good/optimal destination."
  },
  42: {
    bn: "(আমরা তাকে বললাম): 'তুমি তোমার পা দিয়ে ভূমিতে সজোরে আঘাত করো (উরক্বুদ বিররিজলিক - urquḍ bi-rijlik); এই তো সামনে উপস্থিত এক শীতল স্নানীয় জলরাশি এবং রোগ নিরাময়কারী সুপেয় ঝরনা (হাযা মুগতাছালুম বারিদুও ওয়া শারাব - hādhā mughtasalum bāriduw wa-sharāb)!'",
    en: "We instructed him: 'Strike the ground with your foot; here is a cool mineral fluid source for refreshing thermal hydrotherapy and curative hydration!'",
    core_bn: "পায়ের আঘাতে শীতল ও নিরাময়কারী প্রস্রবণ উদ্ঘাটন",
    core_en: "Hydrogeological artesian aquifer emergence triggered by physical action, yielding curative mineral hydrotherapy and therapeutic hydration",
    meta_bn: "ভূগর্ভস্থ খনিজ পানির শীতল প্রস্রবণে গোসল ও তা পান করা ত্বকের মারাত্মক রোগ ও শারীরিক অবক্ষয় থেকে নিরাময়ের এক প্রাকৃতিক হাইড্রোথেরাপিউটিক চিকিৎসা।",
    meta_en: "Thermal mineral hydrotherapy combined with pure cellular hydration flushes metabolic toxins, catalyzing rapid dermal and systemic healing.",
    lexicon: "ارْكُضْ بِرِجْلِكَ (urquḍ bi-rijlik): strike with your foot; مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ (mughtasalun bāridun wa-sharāb): cool washing bath and drink."
  },
  43: {
    bn: "এবং আমরা নিজ অনুগ্রহে তাকে তার পরিবার-পরিজন পুনরায় ফিরিয়ে দিলাম এবং তাদের সাথে সমসংখ্যক আরও বৃদ্ধি করে দিলাম (ওয়া ওয়াহাবনা লাহু আহলাহু ওয়া মিছলাহুম মা'আহুম - wa-wahabnā lahu ahlahu wa-mithlahum ma'ahum)—আমাদের পক্ষ থেকে বিশেষ রহমত এবং প্রজ্ঞাবান চিন্তাশীলদের জন্য এক ঐতিহাসিক বাস্তব শিক্ষা হিসেবে (যিকরা লি-উলিল আলবাব - dhikrā li-uli l-albāb)।",
    en: "And We restored unto him his entire household and doubled their numbers alongside them—as an intimate mercy from Us and as a profound pedagogical case study for all analytical minds.",
    core_bn: "পরিবারের দ্বিগুণ পুনর্বাসন এবং প্রজ্ঞাবানদের জন্য শিক্ষণীয় দৃষ্টান্ত",
    core_en: "Restorative demographic replenishment doubling family capacity as divine grace and enduring pedagogical lesson for rational intellects",
    meta_bn: "চরম রোগশোক ও ক্ষতির পরও ধৈর্য ধরলে জীবন কীভাবে আবার পূর্ণতা ও প্রাচুর্যে ভরে ওঠে, আইয়ুবের ঘটনা তার বৈজ্ঞানিক প্রমাণ।",
    meta_en: "Extreme systemic resilience under traumatic depletion leads to compounding restorative growth when fidelity to truth is maintained.",
    lexicon: "وَوَهَبْنَا لَهُ أَهْلَهُ: and We granted him his family; رَحْمَةً مِّنَّا: mercy from Us; ذِكْرَىٰ لِأُولِي الْأَلْبَابِ: a reminder for people of intellect."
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
console.log(`Successfully updated ${count} ayahs in Surah 38 (Part 1).`);

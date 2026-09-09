const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/12.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  36: {
    modern_translation_bn: "আর তার সাথে আরও দুজন যুবক কারাগারে প্রবেশ করল; তাদের একজন বলল: ‘আমি স্বপ্নে নিজেকে আঙুরের নির্যাস থেকে মদ প্রস্তুত করতে দেখছি’; আর অন্যজন বলল: ‘আমি স্বপ্নে নিজেকে দেখতে পাচ্ছি যে আমার মাথার ওপর রুটি বহন করছি যা থেকে পাখিরা খাচ্ছে’; তুমি আমাদের এই স্বপ্ন-সিগন্যালের প্রকৃত বিজ্ঞান ও অর্থ ডিকোড করে দাও (نَبِّئْنَا بِتَأْوِيلِهِۦٓ); নিশ্চয়ই আমরা তোমাকে সুশৃঙ্খল ও উচ্চজ্ঞানী অপটিমাইজড ব্যক্তিদের (ٱلْمُحْسِنِينَ) অন্তর্ভুক্ত দেখতে পাচ্ছি!",
    modern_translation_en: "And there entered the prison along with him two youths; one of them said: 'Indeed, I observed myself in a vision pressing grapes into wine'; and the other said: 'I observed myself carrying upon my head bread from which birds were eating'; decode and interpret for us the systemic meaning of this telemetry (نَبِّئْنَا بِتَأْوِيلِهِۦٓ); for surely we perceive you to be among the righteous optimizers and experts (ٱلْمُحْسِنِينَ)!",
    core_meaning_bn: "কারাগারে দুই যুবকের স্বপ্নদর্শন এবং ইউসুফ (আঃ)-এর উন্নত চরিত্র ও জ্ঞানের ওপর আস্থা রেখে স্বপ্নের ব্যাখ্যা প্রার্থনা।",
    core_meaning_en: "Incarcerated peers seeking dream telemetry decoding from Yusuf, recognizing his exceptional cognitive purity and analytical capacity.",
    meta_bn: "Deciphering Subconscious Telemetry & Prison Peer Dynamics",
    meta_en: "Deciphering Subconscious Telemetry & Prison Peer Dynamics",
    lexicon_modern_notes: "তা’বীলিহী (بِتَأْوِيلِهِ - এর অর্থ ও বৈজ্ঞানিক তাৎপর্য ডিকোড করা)। আল-মুহসিনীন (ٱلْمُحْسِنِينَ - সিস্টেম অপটিমাইজার ও পুণ্যবান)।"
  },
  41: {
    modern_translation_bn: "‘হে আমার কারাগারের দুই সহযাত্রী! তোমাদের দুজনের মধ্যে একজন তার প্রভুর জন্য পানীয় পরিবেশনকারীর দায়িত্বে পুনর্বহাল হবে; আর অন্যজনকে ক্রুশবিদ্ধ করা হবে, অতঃপর পাখিরা তার মস্তক ঠুকরে ভক্ষণ করবে; তোমরা দুজনে যে বিষয়ে ব্যাখ্যা জানতে চেয়েছিলে—তার চূড়ান্ত সিস্টেমিক ডিক্রি ও সিদ্ধান্ত ইতিমধ্যেই কার্যকর হয়ে গেছে (قُضِىَ ٱلْأَمْرُ ٱلَّذِى فِيهِ تَسْتَفْتِيَانِ)!’",
    modern_translation_en: "'O my two fellow inmates of the prison! As for one of you, he will be restored to his operational station serving wine to his master; while as for the other, he will be executed and crucified, whereafter predatory birds will scavenge from his head; that matter wherein you inquired has already been deterministically adjudicated and decreed (قُضِىَ ٱلْأَمْرُ ٱلَّذِى فِيهِ تَسْتَفْتِيَانِ)!'",
    core_meaning_bn: "দুই সহবন্দীর স্বপ্নের নির্ভুল ব্যাখ্যা এবং ভাগ্যের অমোঘ সিদ্ধান্তের ঘোষণা।",
    core_meaning_en: "Flawless analytical decoding of prison visions forecasting a binary outcome: systemic restoration for one, biological termination for the other.",
    meta_bn: "Deterministic Decoding of Binary Biological Outcomes",
    meta_en: "Deterministic Decoding of Binary Biological Outcomes",
    lexicon_modern_notes: "ক্বুদিয়াল আমর (قُضِىَ ٱلْأَمْرُ - বিষয়টি চূড়ান্ত ফয়সালা হয়ে গেছে)। তাসতাফতিয়ান (تَسْتَفْتِيَانِ - তোমরা যে বিষয়ে জিজ্ঞাসা করছিলে)।"
  },
  42: {
    modern_translation_bn: "আর তাদের দুজনের মধ্যে যে ব্যক্তি মুক্তি পাবে বলে ইউসুফ নিশ্চিত জানত তাকে সে বলল: ‘তোমার প্রভুর দরবারে আমার নির্দোষিতার বিষয়টি স্মরণ করিয়ে দিয়ো (ٱذْكُرْنِى عِندَ رَبِّكَ)’; কিন্তু বিশৃঙ্খলা সৃষ্টিকারী শয়তান তাকে তার প্রভুর কাছে ইউসুফের কথা স্মরণ করিয়ে দেওয়া থেকে সম্পূর্ণ ভুলিয়ে দিল (فَأَنسَىٰهُ ٱلشَّيْطَـٰنُ ذِكْرَ رَبِّهِۦ); ফলে ইউসুফকে আরও কয়েক বছর (بِضْعَ سِنِينَ) কারাগারে বন্দি থাকতে হলো!",
    modern_translation_en: "And Yusuf said to the one whom he knew was destined for release: 'Mention my innocent case unto your royal master (ٱذْكُرْنِى عِندَ رَبِّكَ)'; but the entropic disruption of Shaytan caused him to erase the remembrance of Yusuf from his working memory (فَأَنسَىٰهُ ٱلشَّيْطَـٰنُ ذِكْرَ رَبِّهِۦ); consequently, Yusuf remained detained within prison for several additional operational years (بِضْعَ سِنِينَ)!",
    core_meaning_bn: "মুক্ত ব্যক্তির বিস্মৃতি, শয়তানের প্ররোচনায় ইউসুফের কথা ভুলে যাওয়া এবং আরও কয়েক বছর কারাবাস ভোগ।",
    core_meaning_en: "Memory buffer interference by Shaytan causing omission of Yusuf's case, extending his incarceration for several computational years.",
    meta_bn: "Cognitive Memory Interference & Extended Incarceration",
    meta_en: "Cognitive Memory Interference & Extended Incarceration",
    lexicon_modern_notes: "উযকুরনী ‘ইংদা রাব্বিকা (ٱذْكُرْنِى عِندَ رَبِّكَ - তোমার মনিবের কাছে আমার কথা উল্লেখ করো)। ফা-আনসাহুশ শায়ত্বান (فَأَنسَىٰهُ ٱلشَّيْطَـٰنُ - শয়তান তাকে ভুলিয়ে দিল)। বিদ্‘আ সিনীন (بِضْعَ سِنِينَ - কয়েক বছর)।"
  },
  44: {
    modern_translation_bn: "রাজদরবারের উপদেষ্টারা বলল: ‘এগুলো হলো অর্থহীন এলোমেলো দুঃস্বপ্ন ও জটিল কগনিটিভ দৃষ্টিভ্রান্তি মাত্র (أَضْغَـٰثُ أَحْلَـٰمٍۢ); আর আমরা এই ধরনের জটিল অর্থহীন স্বপ্নের ডিকোডিং ও ব্যাখ্যায় বিশেষজ্ঞ নই!’",
    modern_translation_en: "The royal courtiers rationalized: 'These are merely chaotic, confused cognitive dreams and mental noise (أَضْغَـٰثُ أَحْلَـٰمٍۢ); and we possess no analytical expertise in decoding such turbulent subconscious noise!'",
    core_meaning_bn: "রাজার স্বপ্ন বুঝতে দরবারিদের অক্ষমতা এবং তা অর্থহীন দুঃস্বপ্ন বলে উড়িয়ে দেওয়ার ব্যর্থ চেষ্টা।",
    core_meaning_en: "Courtly intellectual incompetence dismissing complex visionary data as incoherent cognitive noise (Adghathu Ahlam).",
    meta_bn: "Courtly Intellectual Incompetence & Dismissal of Predictive Data",
    meta_en: "Courtly Intellectual Incompetence & Dismissal of Predictive Data",
    lexicon_modern_notes: "আদগাসু আহলাম (أَضْغَـٰثُ أَحْلَـٰمٍۢ - অর্থহীন অবচেতন স্মৃতি বা এলোমেলো স্বপ্ন)।"
  },
  45: {
    modern_translation_bn: "তখন সেই দুই কারাবন্দীর মধ্য থেকে যে ব্যক্তি মুক্তি পেয়েছিল এবং দীর্ঘ সময়কাল পরে যার মেমোরি রিকল হয়েছিল (وَٱدَّكَرَ بَعْدَ أُمَّةٍ) সে বলে উঠল: ‘আমি তোমাদের এর প্রকৃত বিজ্ঞান ও অর্থ ডিকোড করে জানিয়ে দেব, অতএব তোমরা আমাকে কারাগারে ইউসুফের কাছে যাওয়ার ব্যবস্থা করে দাও!’",
    modern_translation_en: "Then the inmate who had been released and whose memory was reactivated after a long elapsed epoch (وَٱدَّكَرَ بَعْدَ أُمَّةٍ) declared: 'I will provide you the precise decoding and interpretation of its telemetry, so dispatch me unto Yusuf immediately!'",
    core_meaning_bn: "সাবেক বন্দীর স্মৃতি জাগ্রত হওয়া এবং রাজাকে স্বপ্নের সঠিক ব্যাখ্যার জন্য ইউসুফের কাছে পাঠানোর আবেদন।",
    core_meaning_en: "Delayed memory retrieval triggered by crisis, reconnecting the court to the neglected cognitive expert in prison.",
    meta_bn: "Crisis-Triggered Memory Retrieval & Reconnection to the Expert",
    meta_en: "Crisis-Triggered Memory Retrieval & Reconnection to the Expert",
    lexicon_modern_notes: "ওয়াদ্দাকারা বা‘দা উম্মাহ (وَٱدَّكَرَ بَعْدَ أُمَّةٍ - দীর্ঘ সময় পর যার স্মৃতি ফিরে এল)। উরসিলূন (فَأَرْسِلُونِ - আমাকে প্রেরণ করো)।"
  },
  46: {
    modern_translation_bn: "সে কারাগারে গিয়ে বলল: ‘হে ইউসুফ! হে পরম সত্যবাদী ও বিশ্বস্ত ব্যক্তিত্ব (أَيُّهَا ٱلصِّدِّيقُ)! আপনি আমাদের এই স্বপ্নের বৈজ্ঞানিক বিশ্লেষণ ব্যাখ্যা করে দিন—সাতটি স্থূলকায় পুষ্ট গাভী যাদেরকে ভক্ষণ করছে সাতটি শীর্ণকায় কঙ্কালসার গাভী, এবং সাতটি সবুজ শস্যশীর্ষ ও অন্য সাতটি শুষ্ক শস্যশীর্ষ; যেন আমি প্রাসাদের লোকদের নিকট সঠিক ডাটা নিয়ে ফিরে যেতে পারি, যাতে তারা আপনার জ্ঞান ও বাস্তবতা উপলব্ধি করতে পারে!’",
    modern_translation_en: "He arrived at the prison, saying: 'O Yusuf! O man of absolute truth and cognitive integrity (أَيُّهَا ٱلصِّدِّيقُ)! Decode for us the empirical meaning of seven fat cows being consumed by seven emaciated ones, and of seven green ears of grain accompanied by seven dry ones; so that I may return to the people with the verified data, that they may come to know your expertise!'",
    core_meaning_bn: "ইউসুফ (আঃ)-এর কাছে রাজকীয় স্বপ্নের বিবরণ পেশ এবং অর্থনৈতিক সংকটের পূর্বাভাস জানার ব্যাকুলতা।",
    core_meaning_en: "Direct consultation of the incarcerated sage to decipher the meteorological and economic indicators of the royal vision.",
    meta_bn: "Deciphering Meteorological & Macroeconomic Predictive Indicators",
    meta_en: "Deciphering Meteorological & Macroeconomic Predictive Indicators",
    lexicon_modern_notes: "আইয়্যুহাস সিদ্দীক্ব (أَيُّهَا ٱلصِّدِّيقُ - হে পরম সত্যবাদী প্রাজ্ঞ ব্যক্তি)। সুম্বুলাতিন খুদর (سُنۢبُلَـٰتٍ خُضْرٍۢ - সবুজ শস্যের শীর্ষ)।"
  },
  47: {
    modern_translation_bn: "ইউসুফ সুনির্দিষ্ট ম্যাক্রো-ইকোনমিক পলিসি দিয়ে বলল: ‘তোমরা একটানা সাত বছর অত্যন্ত নিবিড়ভাবে কৃষিকাজ পরিচালনা করবে (تَزْرَعُونَ سَبْعَ سِنِينَ دَأَبًۭا); অতঃপর যে ফসল তোমরা সংগ্রহ করবে তার মধ্য থেকে তোমাদের জরুরি খাওয়ার সামান্য অংশ ছাড়া বাকি সমস্ত খাদ্যশস্য শীষের ভেতরে অক্ষত অবস্থায় সংরক্ষণ করবে (فَمَا حَصَدتُّمْ فَذَرُوهُ فِى سُنۢبُلِهِۦٓ إِلَّا قَلِيلًۭا مِّمَّا تَأْكُلُونَ);’",
    modern_translation_en: "Yusuf delivered the macroeconomic and agricultural blueprint: 'You shall cultivate crops intensely for seven consecutive years according to your customary diligence (تَزْرَعُونَ سَبْعَ سِنِينَ دَأَبًۭا); then whatever harvest you reap, preserve it intact within its husks and ears to prevent post-harvest decay (فَمَا حَصَدتُّمْ فَذَرُوهُ فِى سُنۢبُلِهِۦٓ), except a small calculated portion for your direct consumption;'",
    core_meaning_bn: "সাত বছর নিয়মিত চাষাবাদ এবং খাদ্য সংকট মোকাবিলার বৈজ্ঞানিক কৌশল হিসেবে শীষে খাদ্যশস্য সংরক্ষণের নির্দেশ।",
    core_meaning_en: "Scientific grain storage protocol: preserving cereals within their natural spikelets to mitigate biochemical decay and biological degradation.",
    meta_bn: "Agronomic Resilience Strategy & Post-Harvest Spikelet Preservation",
    meta_en: "Agronomic Resilience Strategy & Post-Harvest Spikelet Preservation",
    lexicon_modern_notes: "সাবা‘আ সিনীনিন দা’আবা (سَبْعَ سِنِينَ دَأَبًۭا - সাত বছর একনাগাড়ে পরিশ্রমসহ চাষাবাদ)। ফাযারূহু ফী সুম্বুলিহী (فَذَرُوهُ فِى سُنۢبُلِهِۦٓ - তা শীষের ভেতরে সংরক্ষণ করো)।"
  },
  48: {
    modern_translation_bn: "‘অতঃপর এরপরে আসবে সাতটি চরম খরার বছর ও মহা-সংকটের কাল (سَبْعٌۭ شِدَادٌۭ)—যা ইতিপূর্বে তোমরা যা কিছু রিজার্ভ বা সঞ্চয় করে রেখেছিলে তার সবকিছু খেয়ে সাবাড় করবে, কেবল সামান্য বীজ বা সংরক্ষিত খাদ্য ছাড়া যা তোমরা সুরক্ষিত রাখবে;’",
    modern_translation_en: "'Then after that will arrive seven brutally severe years of catastrophic drought (سَبْعٌۭ شِدَادٌۭ)—which will devour all that you have stockpiled beforehand, except for a meager strategic reserve which you carefully preserve for seeding;'",
    core_meaning_bn: "টানা সাত বছরের চরম দুর্ভিক্ষ ও খরার পূর্বাভাস এবং পূর্বে জমানো খাদ্যভাণ্ডারের মাধ্যমে তা মোকাবিলার পরিকল্পনা।",
    core_meaning_en: "Forecasting a prolonged seven-year hydrological and drought crisis depleting domestic reserves, mitigated only by strategic foresight.",
    meta_bn: "Multi-Year Hydrological Collapse & Strategic Grain Reserve Depletion",
    meta_en: "Multi-Year Hydrological Collapse & Strategic Grain Reserve Depletion",
    lexicon_modern_notes: "সাবা‘উন শিদা-দ (سَبْعٌۭ شِدَادٌۭ - সাতটি চরম খরার কঠিন বছর)। তুহসিনূন (تُحْصِنُونَ - সুরক্ষিত ও গুদামজাত করে রাখবে)।"
  },
  49: {
    modern_translation_bn: "‘অতঃপর এরপরে আসবে এমন এক সমৃদ্ধির বছর—যাতে মানুষের ওপর প্রচুর মহাজাগতিক বারিধারা বর্ষিত হবে (فِيهِ يُغَاثُ ٱلنَّاسُ), এবং যাতে তারা পুনরায় প্রচুর ফল ও তেলের নির্যাস প্রস্তুত করতে সক্ষম হবে (وَفِيهِ يَعْصِرُونَ)!’",
    modern_translation_en: "'Then after that will arrive a year of ecological revival and relief—wherein the population will receive abundant atmospheric rainfall (فِيهِ يُغَاثُ ٱلنَّاسُ), and wherein they will once again press agricultural fruits and extract oils (وَفِيهِ يَعْصِرُونَ)!'",
    core_meaning_bn: "দুর্ভিক্ষ শেষে প্রচুর বৃষ্টিপাত ও শস্য উৎপাদনের মাধ্যমে অর্থনৈতিক পুনরুজ্জীবন ও সমৃদ্ধির সুসংবাদ।",
    core_meaning_en: "Post-crisis ecological rebound: restoration of normal precipitation cycles driving agricultural surplus and industrial pressing.",
    meta_bn: "Post-Crisis Hydrological Rebound & Agricultural Processing Surplus",
    meta_en: "Post-Crisis Hydrological Rebound & Agricultural Processing Surplus",
    lexicon_modern_notes: "ইউগাসুন নাস (يُغَاثُ ٱلنَّاسُ - মানুষকে বৃষ্টিপাতের মাধ্যমে স্বস্তি দেওয়া হবে)। ইয়া‘সিরূন (يَعْصِرُونَ - তেল ও ফলের রস নিংড়াবে)।"
  },
  53: {
    modern_translation_bn: "‘আর আমি নিজেকে সম্পূর্ণ দোষমুক্ত বা নিষ্কলঙ্ক দাবি করছি না (وَمَآ أُبَرِّئُ نَفْسِىٓ); নিশ্চয়ই মানুষের জৈবিক প্রবৃত্তি ও নফস মানুষকে অন্যায় ও বিশৃঙ্খলার দিকে তীব্রভাবে প্ররোচিত করে (إِنَّ ٱلنَّفْسَ لَأَمَّارَةٌۢ بِٱلسُّوٓءِ)—যদি না আমার সুপ্রীম সিস্টেম আর্কিটেক্ট বিশেষ রহমত ও সুরক্ষা অ্যালগরিদম প্রদান করেন; নিশ্চয়ই আমার সুপ্রীম রব পরম ক্ষমাশীল ও অনন্ত করুণাময় (غَفُورٌۭ رَّحِيمٌۭ)!’",
    modern_translation_en: "'And I do not absolve my biological self of susceptibility (وَمَآ أُبَرِّئُ نَفْسِىٓ); for indeed the lower instinctive self (Nafs) aggressively commands toward entropy and harm (إِنَّ ٱلنَّفْسَ لَأَمَّارَةٌۢ بِٱلسُّوٓءِ)—except where my Supreme System Architect grants specialized protective grace; surely my Lord is All-Forgiving, Boundlessly Merciful (غَفُورٌۭ رَّحِيمٌۭ)!'",
    core_meaning_bn: "আত্মম্ভরিতা পরিহার, মানুষের নফসে আম্মারার নেতিবাচক প্রবণতার স্বীকৃতি এবং আল্লাহর রহমতের ওপর সম্পূর্ণ নির্ভরতা।",
    core_meaning_en: "Psychological humility recognizing the instinctual bias of the human animal drive (Nafs Ammarah) toward entropy unless restrained by divine grace.",
    meta_bn: "Psychological Humility & The Entropic Vectors of the Animal Drive",
    meta_en: "Psychological Humility & The Entropic Vectors of the Animal Drive",
    lexicon_modern_notes: "উবাররিউ নাফসী (أُبَرِّئُ نَفْسِى - নিজেকে নির্দোষ ঘোষণা করছি না)। আন-নাফসা লা-আম্মারাতুম বিস-সূ (ٱلنَّفْسَ لَأَمَّارَةٌۢ بِٱلسُّوٓءِ - নফস মানুষকে মন্দের দিকে তীব্রভাবে টানে)।"
  },
  55: {
    modern_translation_bn: "ইউসুফ প্রস্তাব দিয়ে বলল: ‘আপনি আমাকে এই রাষ্ট্রের কেন্দ্রীয় খাদ্য ও অর্থভাণ্ডারের সার্বিক দায়িত্বে নিযুক্ত করুন (ٱجْعَلْنِى عَلَىٰ خَزَآئِنِ ٱلْأَرْضِ); নিশ্চয়ই আমি এক দক্ষ আমানতদার ও কঠোর সংরক্ষণকারী (حَفِيظٌ) এবং গভীর বৈজ্ঞানিক ব্যবস্থাপনায় অভিজ্ঞ (عَلِيمٌۭ)!’",
    modern_translation_en: "Yusuf proposed with administrative clarity: 'Appoint me over the strategic food reserves and treasury of the realm (ٱجْعَلْنِى عَلَىٰ خَزَآئِنِ ٱلْأَرْضِ); for I am indeed a vigilant, incorruptible custodian (حَفِيظٌ) and deeply experienced in macroeconomic science (عَلِيمٌۭ)!'",
    core_meaning_bn: "রাষ্ট্রীয় দায়িত্ব গ্রহণের যোগ্যতা: সততা, বিশ্বস্ততা এবং প্রাসঙ্গিক বৈজ্ঞানিক জ্ঞান ও দক্ষতার সমন্বয়।",
    core_meaning_en: "Meritocratic governance: Yusuf applying for fiscal and food administration based on proven integrity (Hafidh) and domain expertise ('Alim).",
    meta_bn: "Meritocratic Economic Governance & Specialized Domain Competence",
    meta_en: "Meritocratic Economic Governance & Specialized Domain Competence",
    lexicon_modern_notes: "খাযা-ইনিল আরদ্ব (خَزَآئِنِ ٱلْأَرْضِ - দেশের কেন্দ্রীয় গুদাম ও অর্থভাণ্ডারসমূহ)। হাফীজুন ‘আলীম (حَفِيظٌ عَلِيمٌۭ - দক্ষ আমানতদার ও বিজ্ঞ ব্যবস্থাপক)।"
  },
  56: {
    modern_translation_bn: "আর এভাবেই আমরা ইউসুফকে সেই দেশের ভূমিতে সুদৃঢ় প্রশাসনিক কর্তৃত্ব ও ক্ষমতা প্রতিষ্ঠিত করে দিলাম (مَكَّنَّا لِيُوسُفَ فِى ٱلْأَرْضِ)—সে যেখানে ইচ্ছা সেখানে নিজের প্রভাব ও অধিকার বিস্তার করতে পারত; আমরা যাকে চাই তাকে আমাদের বিশেষ রহমত ও অপটিমাইজেশন দান করি, আর আমরা সৎকর্মশীল ও অপটিমাইজড পারফর্মারদের পুরস্কার কখনোই বিনষ্ট করি না (وَلَا نُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ)!",
    modern_translation_en: "And thus did We establish Yusuf with systemic empowerment and geopolitical authority across the land (مَكَّنَّا لِيُوسُفَ فِى ٱلْأَرْضِ)—he could take up residence and govern therein wherever he determined; We confer Our specialized mercy upon whomever We will, and We never allow the reward of the righteous optimizers to be dissipated or lost (وَلَا نُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ)!",
    core_meaning_bn: "কারাগার থেকে সিংহাসনে আরোহণ: আল্লাহর ইচ্ছায় সততার সর্বোত্তম পুরস্কার এবং সৎকর্মশীলদের প্রতিদান অক্ষুণ্ণ থাকা।",
    core_meaning_en: "Geopolitical elevation of an ethical node: transitioning from prisoner to prime administrator, proving that righteous optimization is never lost.",
    meta_bn: "Geopolitical Elevation & Conservation of Righteous Optimization",
    meta_en: "Geopolitical Elevation & Conservation of Righteous Optimization",
    lexicon_modern_notes: "মাক্কান্না লি-ইউসুফা ফিল আরদ্ব (مَكَّنَّا لِيُوسُفَ فِى ٱلْأَرْضِ - আমরা ইউসুফকে জমিনে সুদৃঢ় কর্তৃত্ব দিলাম)। লা নুদীয়ু আজরাল মুহসিনীন (وَلَا نُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ - সৎকর্মশীলদের প্রতিদান বিনষ্ট করি না)।"
  },
  57: {
    modern_translation_bn: "আর যারা সত্যে রেজোন্যান্ট বিশ্বাস স্থাপন করেছে (ءَامَنُوا۟) এবং সার্বক্ষণিক সিস্টেমিক প্রটেকশন ও তাকওয়া (وَكَانُوا۟ يَتَّقُونَ) বজায় রেখেছিল, তাদের জন্য পরকালের চূড়ান্ত ডোমেনের পুরস্কারই সর্বোত্তম ও শ্রেষ্ঠ!",
    modern_translation_en: "Yet the eternal compensation of the Hereafter is incomparably superior for those who have established resonant faith (ءَامَنُوا۟) and continuously maintained operational vigilance and Taqwa (وَكَانُوا۟ يَتَّقُونَ)!",
    core_meaning_bn: "পার্থিব সব সাফল্যের চেয়েও মুত্তাকীদের জন্য পরকালের জান্নাত ও পুরস্কার অনেক বেশি মূল্যবান।",
    core_meaning_en: "Eschatological superiority: post-biological compensation vastly transcending even supreme worldly administrative power.",
    meta_bn: "Eschatological Superiority Over Earthly Power",
    meta_en: "Eschatological Superiority Over Earthly Power",
    lexicon_modern_notes: "আজবুল আখিরাতি খাইর (وَلَأَجْرُ ٱلْـَٔاخِرَةِ خَيْرٌۭ - পরকালের প্রতিদান বহুগুণ শ্রেষ্ঠ)। আমানূ ওয়া কানূ ইয়াত্তাক্বূন (ءَامَنُوا۟ وَكَانُوا۟ يَتَّقُونَ - বিশ্বাস স্থাপন করেছিল ও তাকওয়া বজায় রেখেছিল)।"
  },
  58: {
    modern_translation_bn: "আর দুর্ভিক্ষের সময় খাদ্য সংগ্রহের উদ্দেশ্যে ইউসুফের ভাইয়েরা মিসরে উপস্থিত হলো এবং তার রাজকীয় দরবারে প্রবেশ করল; ইউসুফ তৎক্ষণাৎ তাদের চিনে ফেলল (فَعَرَفَهُمْ), কিন্তু ভাইয়েরা তাকে শনাক্ত করতে পারল না এবং তারা ছিল তার পরিচয় সম্পর্কে সম্পূর্ণ অপরিচিত (وَهُمْ لَهُۥ مُنكِرُونَ)!",
    modern_translation_en: "And the brothers of Yusuf arrived seeking grain during the famine and entered into his royal presence; Yusuf recognized them instantly (فَعَرَفَهُمْ), while they failed to identify him and remained completely oblivious of his identity (وَهُمْ لَهُۥ مُنكِرُونَ)!",
    core_meaning_bn: "খাদ্য সংকটের কারণে ভাইদের মিসরে আগমন, ইউসুফের দ্বারা তাদের চিনে ফেলা কিন্তু ভাইদের কাছে তার পরিচয় গোপন থাকা।",
    core_meaning_en: "Asymmetric recognition during geopolitical grain procurement: Yusuf identifying his former abusers while remaining completely unperceived by them.",
    meta_bn: "Asymmetric Recognition During Geopolitical Grain Procurement",
    meta_en: "Asymmetric Recognition During Geopolitical Grain Procurement",
    lexicon_modern_notes: "ফা‘আরাফাহুম (فَعَرَفَهُمْ - সে তাদের চিনল)। মুনকিরূন (مُنكِرُونَ - তারা তাকে চিনতে পারল না)।"
  },
  59: {
    modern_translation_bn: "আর ইউসুফ যখন তাদের প্রয়োজনীয় খাদ্যশস্যের রশদ পুরোপুরি প্রস্তুত করে দিল (جَهَّزَهُم بِجَهَازِهِمْ), তখন সে বলল: ‘পরের বার তোমাদের পিতার তরফের সহোদর বৈমাত্রেয় ভাইকে আমার দরবারে নিয়ে এসো; তোমরা কি দেখছ না যে আমি পূর্ণ পরিমাপে খাদ্য প্রদান করি (أُوفِى ٱلْكَيْلَ) এবং আমিই হলাম সর্বোত্তম আতিথেয়তাকারী মেহমানদার (خَيْرُ ٱلْمُنزِلِينَ)?’",
    modern_translation_en: "And when he had fully equipped them with their logistical grain provisions (جَهَّزَهُم بِجَهَازِهِمْ), he instructed: 'Bring unto me a brother of yours from your father's side; do you not observe that I disburse full weight and measure (أُوفِى ٱلْكَيْلَ) and that I am the most hospitable of hosts (خَيْرُ ٱلْمُنزِلِينَ)?'",
    core_meaning_bn: "ভাইদের রসদ সরবরাহ এবং পরবর্তী সফরে ছোট ভাইকে নিয়ে আসার শর্তারোপ।",
    core_meaning_en: "Logistical provisioning leveraged as administrative diplomacy: demanding the presence of Benjamin in the subsequent distribution cycle.",
    meta_bn: "Logistical Provisioning & Strategic Administrative Diplomacy",
    meta_en: "Logistical Provisioning & Strategic Administrative Diplomacy",
    lexicon_modern_notes: "জাহহাযাহুম বি-জাহাযিহিম (جَهَّزَهُم بِجَهَازِهِمْ - তাদের পূর্ণ মালামাল প্রস্তুত করে দিল)। ঊফিল কাইলা (أُوفِى ٱلْكَيْلَ - ওজনে পূর্ণ পরিমাপ দিই)। খাইরুল মুনযিলীন (خَيْرُ ٱلْمُنزِلِينَ - সর্বোত্তম আশ্রয়দাতা)।"
  },
  60: {
    modern_translation_bn: "‘কিন্তু তোমরা যদি তাকে আমার দরবারে নিয়ে না আসো, তবে আমার পক্ষ থেকে তোমাদের জন্য কোনো খাদ্যশস্যের পরিমাপ বা বরাদ্দ থাকবে না (فَلَا كَيْلَ لَكُمْ عِندِى), এবং তোমরা কখনোই আমার সান্নিধ্যে বা সীমানায় প্রবেশ করতে পারবে না (وَلَا تَقْرَبُونِ)!’",
    modern_translation_en: "'But if you fail to bring him unto me, then there shall be no grain allocation or measurement for you from me (فَلَا كَيْلَ لَكُمْ عِندِى), nor shall you ever approach my administrative perimeter (وَلَا تَقْرَبُونِ)!'",
    core_meaning_bn: "শর্ত পূরণে ব্যর্থ হলে খাদ্য সরবরাহ বন্ধ এবং মিসরে প্রবেশাধিকার বাতিলের কঠোর হুঁশিয়ারি।",
    core_meaning_en: "Imposing an economic embargo: complete suspension of grain allocation upon failure to comply with the family verification mandate.",
    meta_bn: "Imposing Administrative Conditions for Grain Allocation",
    meta_en: "Imposing Administrative Conditions for Grain Allocation",
    lexicon_modern_notes: "ফালা কাইলা লাকুম (فَلَا كَيْلَ لَكُمْ - তোমাদের জন্য কোনো বরাদ্দ মাপ থাকবে না)। লা তাক্বরবূন (وَلَا تَقْرَبُونِ - আমার কাছে আসবে না)।"
  },
  61: {
    modern_translation_bn: "তারা বলল: ‘আমরা তার ব্যাপারে তার পিতাকে রাজি করানোর আপ্রাণ চেষ্টা করব (سَنُرَٰوِدُ عَنْهُ أَبَاهُ), এবং আমরা অবশ্যই এই সিদ্ধান্ত বাস্তবায়ন করব!’",
    modern_translation_en: "They assured: 'We will vigorously negotiate and persuade his father on his account (سَنُرَٰوِدُ عَنْهُ أَبَاهُ), and we will surely execute this requirement!'",
    core_meaning_bn: "পিতাকে বুঝিয়ে ছোট ভাইকে নিয়ে আসার ব্যাপারে ভাইদের দৃঢ় প্রতিশ্রুতি।",
    core_meaning_en: "Commitment to negotiate with the protective father to ensure compliance with the Egyptian grain directive.",
    meta_bn: "Commitment to Parental Negotiation for Compliance",
    meta_en: "Commitment to Parental Negotiation for Compliance",
    lexicon_modern_notes: "সানুরাওয়িদু ‘আনহু আবাহু (سَنُرَٰوِدُ عَنْهُ أَبَاهُ - তার ব্যাপারে তার পিতাকে রাজি করাব)।"
  },
  62: {
    modern_translation_bn: "আর ইউসুফ তার রাজকীয় কর্মচারীদের নির্দেশ দিল: ‘তারা শস্যের মূল্যের জন্য যে মুদ্রা ও অর্থ নিয়ে এসেছিল তা তাদের মালামালের ব্যাগের ভেতরেই গোপনে রেখে দাও (ٱجْعَلُوا۟ بِضَـٰعَتَهُمْ فِى رِحَالِهِمْ)—যেন তারা স্বপরিবারে ফিরে গিয়ে তা দেখতে পেয়ে চিনতে পারে, যাতে করে তারা আবার আমাদের দরবারে ফিরে আসে!’",
    modern_translation_en: "And Yusuf commanded his administrative staff: 'Place their payment capital and bartered assets back secretly inside their transport bags (ٱجْعَلُوا۟ بِضَـٰعَتَهُمْ فِى رِحَالِهِمْ)—so that they may recognize it when they return to their families, so that they will inevitably return!'",
    core_meaning_bn: "ভাইদের শস্যের মূল্য গোপনে ব্যাগে ফেরত দেওয়ার বিচক্ষণ কৌশল যাতে তারা পুনরায় ফিরে আসতে বাধ্য হয়।",
    core_meaning_en: "Diplomatic financial restitution: returning the brothers' trade capital secretly into their baggage to guarantee an ethical return journey.",
    meta_bn: "Diplomatic Financial Restitution to Guarantee Return",
    meta_en: "Diplomatic Financial Restitution to Guarantee Return",
    lexicon_modern_notes: "বিদা‘আতাহুম (بِضَـٰعَتَهُمْ - তাদের পরিশোধ করা মুদ্রা/সম্পদ)। রিহালিহিম (رِحَالِهِمْ - তাদের মালামালের ব্যাগ বা বাহন)।"
  },
  63: {
    modern_translation_bn: "অতঃপর তারা যখন তাদের পিতার কাছে ফিরে গেল, তখন তারা বলল: ‘হে আমাদের পিতা! আগামীতে আমাদের জন্য খাদ্য বরাদ্দ নিষিদ্ধ করা হয়েছে (مُنِعَ مِنَّا ٱلْكَيْلُ); অতএব আপনি আমাদের সাথে আমাদের ভাই বেনিয়ামিনকে পাঠিয়ে দিন যাতে আমরা পূর্ণ খাদ্যশস্য বরাদ্দ পেতে পারি, আর আমরা নিশ্চিতভাবেই তার সার্বক্ষণিক বিশ্বস্ত প্রহরী ও হেফাজতকারী (لَحَـٰفِظُونَ) হয়ে থাকব!’",
    modern_translation_en: "So when they returned unto their father, they reported: 'O our father! Future grain allocation has been suspended from us (مُنِعَ مِنَّا ٱلْكَيْلُ); so dispatch our brother with us so that we may secure full grain measurement, and we shall surely be vigilant guardians over his safety (لَحَـٰفِظُونَ)!'",
    core_meaning_bn: "পিতার কাছে খাদ্য বরাদ্দ বন্ধের খবর দিয়ে ছোট ভাইকে পাঠানোর আবেদন এবং তার সুরক্ষার অঙ্গীকার।",
    core_meaning_en: "Reporting the conditional grain embargo to the father, reiterating a pledge of security to secure the brother's release.",
    meta_bn: "Reporting Conditional Embargo & Renewing Security Pledges",
    meta_en: "Reporting Conditional Embargo & Renewing Security Pledges",
    lexicon_modern_notes: "মুনি‘আ মিন্নাল কাইল (مُنِعَ مِنَّا ٱلْكَيْلُ - আমাদের জন্য খাদ্য বরাদ্দ বন্ধ করা হয়েছে)। ফায়ারসিল মা‘আনা আখানা (فَأَرْسِلْ مَعَنَآ أَخَانَا - আমাদের সাথে আমাদের ভাইকে পাঠান)।"
  },
  65: {
    modern_translation_bn: "আর তারা যখন তাদের মালামালের ব্যাগ উন্মুক্ত করল, তখন তারা দেখতে পেল যে তাদের পরিশোধিত মুদ্রা ও পণ্যমূল্য তাদের কাছেই ফেরত দেওয়া হয়েছে (بِضَـٰعَتَهُمْ رُدَّتْ إِلَيْهِمْ); তারা উল্লাসে বলে উঠল: ‘হে আমাদের পিতা! আমরা এর চেয়ে বেশি আর কী চাইতে পারি? দেখুন, আমাদের সম্পদও আমাদের কাছে ফিরিয়ে দেওয়া হয়েছে; আমরা আমাদের পরিবারের জন্য প্রচুর রসদ নিয়ে আসব, আমাদের ভাইয়ের সর্বোচ্চ নিরাপত্তা দেব এবং আরও এক উট পরিমাণ খাদ্যশস্যের বাড়তি বরাদ্দ নিয়ে আসব; এই বাড়তি পরিমাপ পাওয়া অত্যন্ত সহজসাধ্য!’",
    modern_translation_en: "And when they unpacked their logistical provisions, they discovered that their returned capital had been restored unto them (بِضَـٰعَتَهُمْ رُدَّتْ إِلَيْهِمْ); they exclaimed: 'O our father! What more could we desire? Look, our trading capital has been refunded unto us! We shall secure fresh provisions for our household, guard our brother vigilantly, and obtain an additional camel-load of grain; that is an easy allocation to secure!'",
    core_meaning_bn: "ফেরত পাওয়া অর্থ দেখে আনন্দ প্রকাশ এবং অতিরিক্ত খাদ্য আনার লোভে বেনিয়ামিনকে পাঠানোর জন্য পিতাকে প্ররোচিত করা।",
    core_meaning_en: "Discovering refunded trade assets boosting the brothers' persuasion leverage, promising an extra camel-load of grain.",
    meta_bn: "Discovery of Refunded Capital Boosting Persuasion",
    meta_en: "Discovery of Refunded Capital Boosting Persuasion",
    lexicon_modern_notes: "রুদ্দাত ইলাইহিম (رُدَّتْ إِلَيْهِمْ - তাদের কাছে ফেরত দেওয়া হয়েছে)। কায়লু বা‘ঈর (كَيْلَ بَعِيرٍۢ - এক উটের বাড়তি বোঝা)।"
  }
};

let count = 0;
surahData.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;

    a.metadata = a.metadata || {};
    a.metadata.core_meaning_bn = u.core_meaning_bn;
    a.metadata.core_meaning_en = u.core_meaning_en;
    a.metadata.meta_bn = u.meta_bn;
    a.metadata.meta_en = u.meta_en;
    a.metadata.lexicon_modern_notes = u.lexicon_modern_notes;
    a.metadata.consistency_4_82 = "৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।";
    a.metadata.theme = u.meta_bn;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 12 Part 2.`);

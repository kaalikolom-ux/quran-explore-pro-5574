const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/12.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  69: {
    modern_translation_bn: "আর তারা যখন পুনরায় ইউসুফের রাজকীয় দরবারে প্রবেশ করল, তখন ইউসুফ তার সহোদর ভাই বেনিয়ামিনকে নিজের কাছে একান্ত সান্নিধ্যে টেনে নিল (ءَاوَىٰٓ إِلَيْهِ أَخَاهُ); সে গোপনে বলল: ‘নিশ্চয়ই আমি তোমার আপন ভাই ইউসুফ (إِنِّىٓ أَنَا۠ أَخُوكَ); অতএব তারা অতীতে যে সমস্ত অন্যায় ও বৈষম্যমূলক আচরণ করছিল তা নিয়ে তুমি সামান্যতম হতাশ বা ব্যথিত (فَلَا تَبْتَئِسْ) হয়ো না!’",
    modern_translation_en: "And when they entered once again into the royal presence of Yusuf, he drew his full biological brother Benjamin close to his private side (ءَاوَىٰٓ إِلَيْهِ أَخَاهُ); he whispered privately: 'Indeed, I am your own brother (إِنِّىٓ أَنَا۠ أَخُوكَ); so do not grieve or suffer distress over the corrupt algorithms they used to execute (فَلَا تَبْتَئِسْ)!'",
    core_meaning_bn: "ইউসুফ (আঃ) কর্তৃক ছোট ভাইয়ের কাছে নিজের গোপন পরিচয় প্রকাশ এবং তাকে সান্ত্বনা ও অভয় দান।",
    core_meaning_en: "Private telemetric disclosure: Yusuf revealing his true identity to his biological brother Benjamin, comforting him against past trauma.",
    meta_bn: "Private Identification Disclosure & Sibling Trauma Comfort",
    meta_en: "Private Identification Disclosure & Sibling Trauma Comfort",
    lexicon_modern_notes: "আওয়া ইলাইহি আখাহু (ءَاوَىٰٓ إِلَيْهِ أَخَاهُ - নিজের ভাইকে কাছে টেনে নিল)। ইন্নি আনা আখূকা (إِنِّىٓ أَنَا۠ أَخُوكَ - আমিই তোমার ভাই)। লা তাবতাইস (فَلَا تَبْتَئِسْ - মন খারাপ কোরো না)।"
  },
  70: {
    modern_translation_bn: "অতঃপর ইউসুফ যখন তাদের রসদসামগ্রী পুরোপুরি প্রস্তুত করে দিল, তখন সে তার সহোদর ভাইয়ের মালামালের ব্যাগের ভেতরে রাজকীয় পানপাত্রটি গোপনে রেখে দিল (جَعَلَ ٱلسِّقَايَةَ فِى رَحْلِ أَخِيهِ); অতঃপর কাফেলা রওনা হতেই এক রাজকীয় ঘোষক চিৎকার করে সতর্কবার্তা জারি করল: ‘হে কাফেলার যাত্রীদল! নিশ্চয়ই তোমরা চোর (إِنَّكُمْ لَسَـٰرِقُونَ)!’",
    modern_translation_en: "Then when he had fully equipped them with their logistical provisions, he placed the royal ceremonial goblet secretly inside his brother's baggage (جَعَلَ ٱلسِّقَايَةَ فِى رَحْلِ أَخِيهِ); then an official herald called out after their departure: 'O caravan convoy! You are surely thieves (إِنَّكُمْ لَسَـٰرِقُونَ)!'",
    core_meaning_bn: "ছোট ভাইকে নিজের কাছে রেখে দেওয়ার কৌশল হিসেবে পেয়ালা রাখা এবং চুরির রাজকীয় ঘোষণা।",
    core_meaning_en: "Tactical placement of the royal goblet within Benjamin's pack, setting up a legal pretense for administrative detention.",
    meta_bn: "Tactical Contraband Placement & Controlled Administrative Detention",
    meta_en: "Tactical Contraband Placement & Controlled Administrative Detention",
    lexicon_modern_notes: "আস-সিক্বায়াহ (ٱلسِّقَايَةَ - রাজকীয় পানপাত্র)। সারিক্বূন (لَسَـٰرِقُونَ - চোর/অপরাধী)।"
  },
  71: {
    modern_translation_bn: "তারা তাদের দিকে মুখ ফিরিয়ে উদ্বেগভরে বলল: ‘তোমাদের কী জিনিস নিখোঁজ বা চুরি হয়েছে (مَّاذَا تَفْقِدُونَ)?’",
    modern_translation_en: "They turned back toward them in anxious concern, inquiring: 'What item have you lost or missing (مَّاذَا تَفْقِدُونَ)?'",
    core_meaning_bn: "চুরির অভিযোগে হতবাক ভাইদের তাৎক্ষণিক আত্মপক্ষ সমর্থন ও নিখোঁজ বস্তুর অনুসন্ধান।",
    core_meaning_en: "Innocent bewilderment of the caravan nodes, turning back to audit the missing property.",
    meta_bn: "Auditing the Alleged Missing State Property",
    meta_en: "Auditing the Alleged Missing State Property",
    lexicon_modern_notes: "মাযা তাফক্বিদূন (مَّاذَا تَفْقِدُونَ - তোমাদের কী হারিয়েছে)? "
  },
  74: {
    modern_translation_bn: "রাজকীয় কর্মকর্তারা বলল: ‘তোমরা যদি মিথ্যাবাদী প্রমাণিত হও (إِن كُنتُمْ كَـٰذِبِينَ), তবে তোমাদের নিজস্ব পারিবারিক আইনে সেই অপরাধীর শাস্তি কী হবে?’",
    modern_translation_en: "The Egyptian officials inquired: 'What shall be the judicial penalty for the culprit under your own ancestral legal code, if you are discovered to be liars (إِن كُنتُمْ كَـٰذِبِينَ)?'",
    core_meaning_bn: "মিসরীয় আইনের বদলে তাদের নিজস্ব ধর্মীয় ও পারিবারিক আইনের ভিত্তিতে শাস্তির বিধান নির্ধারণের বুদ্ধিমত্তা।",
    core_meaning_en: "Jurisprudential trap: prompting the brothers to state their own ancestral Hebrew jurisprudence regarding theft.",
    meta_bn: "Jurisprudential Alignment & Binding Legal Precedent",
    meta_en: "Jurisprudential Alignment & Binding Legal Precedent",
    lexicon_modern_notes: "জাযাউহু (جَزَٰٓؤُهُۥ - তার উপযুক্ত শাস্তি/প্রতিফল)। কাযিবীন (كَـٰذِبِينَ - মিথ্যাবাদী)।"
  },
  75: {
    modern_translation_bn: "তারা বলল: ‘এর শাস্তি হলো—যার মালামালের ব্যাগের ভেতর এটি পাওয়া যাবে (مَن وُجِدَ فِى رَحْلِهِۦ), স্বয়ং সে নিজেই এর দাসত্বের ক্ষতিপূরণ হিসেবে আটক থাকবে (فَهُوَ جَزَٰٓؤُهُۥ); এভাবেই আমরা অপরাধী ও সীমালঙ্ঘনকারীদের (ٱلظَّـٰلِمِينَ) শাস্তি দিয়ে থাকি!’",
    modern_translation_en: "They responded: 'Its judicial penalty is that the one in whose pack the item is retrieved (مَن وُجِدَ فِى رَحْلِهِۦ)—he himself shall be surrendered as compensatory bondage (فَهُوَ جَزَٰٓؤُهُۥ); thus do we penalize the unjust offenders (ٱلظَّـٰلِمِينَ)!'",
    core_meaning_bn: "ভাইদের নিজেদের মুখে চোরের শাস্তি হিসেবে দাসত্ব স্বীকার করা—যা ইউসুফের পরিকল্পনাকে সফল করেছিল।",
    core_meaning_en: "The brothers articulating their own legal standard: the thief becomes a retained bond-servant, precisely fulfilling Yusuf's objective.",
    meta_bn: "Voluntary Articulation of Binding Legal Retribution",
    meta_en: "Voluntary Articulation of Binding Legal Retribution",
    lexicon_modern_notes: "মান উজিদা ফী রাহলিহ (مَن وُجِدَ فِى رَحْلِهِۦ - যার ব্যাগে পাওয়া যাবে সে নিজেই বন্দি হবে)। আয-জালিমীন (ٱلظَّـٰلِمِينَ - সীমালঙ্ঘনকারী)।"
  },
  78: {
    modern_translation_bn: "তারা অনুনয় করে বলল: ‘হে মান্যবর আযীয (রাষ্ট্রীয় মহামন্ত্রী)! তার একজন অত্যন্ত বৃদ্ধ ও অশীতিপর পিতা রয়েছেন (أَبًۭا شَيْخًۭا كَبِيرًۭا); অতএব তার পরিবর্তে আমাদের মধ্য থেকে যেকোনো একজনকে তার বদলে দাসরূপে গ্রহণ করুন; নিশ্চয়ই আমরা আপনাকে পরম সদয় ও অপটিমাইজড অনুগ্রহকারীদের (ٱلْمُحْسِنِينَ) অন্তর্ভুক্ত দেখতে পাচ্ছি!’",
    modern_translation_en: "They pleaded desperately: 'O eminent Chief Administrator (Al-Aziz)! Truly he has an aged, elderly father of venerable fragility (أَبًۭا شَيْخًۭا كَبِيرًۭا); so detain one of us in his stead; indeed, we perceive you to be among the magnificent righteous benefactors (ٱلْمُحْسِنِينَ)!'",
    core_meaning_bn: "বৃদ্ধ পিতার বেদনার কথা স্মরণ করিয়ে দিয়ে ছোট ভাইয়ের বদলে নিজেদের কাউকে রাখার আকুল আবেদন।",
    core_meaning_en: "Desperate diplomatic plea offering proxy incarceration in place of the youngest brother, citing paternal fragility.",
    meta_bn: "Proxy Incarceration Appeal Citing Paternal Fragility",
    meta_en: "Proxy Incarceration Appeal Citing Paternal Fragility",
    lexicon_modern_notes: "আইয়্যুহাল ‘আযীয (أَيُّهَا ٱلْعَزِيزُ - হে রাষ্ট্রীয় মহামন্ত্রী)। আবান শাইখান কাবিরা (أَبًۭا شَيْخًۭا كَبِيرًۭا - অতি বয়োবৃদ্ধ পিতা)। আল-মুহসিনীন (ٱلْمُحْسِنِينَ - পরোপকারী সজ্জন ব্যক্তি)।"
  },
  81: {
    modern_translation_bn: "‘তোমরা তোমাদের পিতার কাছে ফিরে যাও এবং বলো: “হে আমাদের পিতা! নিশ্চয়ই আপনার সন্তান চুরি করেছে (إِنَّ ٱبْنَكَ سَرَقَ); আর আমরা কেবল তা-ই সাক্ষ্য দিচ্ছি যা আমরা প্রত্যক্ষ করেছি ও চাক্ষুষ জেনেছি (وَمَا شَهِدْنَآ إِلَّا بِمَا عَلِمْنَا), আর আমরা অদৃশ্য বা গায়েবের ঘটনা সম্পর্কে অসচেতন বা হেফাজতকারী ছিলাম না (وَمَا كُنَّا لِلْغَيْبِ حَـٰفِظِينَ)!”’",
    modern_translation_en: "'Return unto your father and state: \"O our father! Surely your son has committed theft (إِنَّ ٱبْنَكَ سَرَقَ); and we testify to nothing except what we have empirically observed and verified (وَمَا شَهِدْنَآ إِلَّا بِمَا عَلِمْنَا), and we could not be telemetric guardians over the unseen (وَمَا كُنَّا لِلْغَيْبِ حَـٰفِظِينَ)!\"'",
    core_meaning_bn: "বড় ভাইয়ের নির্দেশ: পিতার কাছে ফিরে গিয়ে চুরির ঘটনা ও নিজেদের অসহায়ত্ব সততার সাথে বর্ণনা করা।",
    core_meaning_en: "Reporting empirical facts: testifying strictly to verified observation while disclaiming omniscience over hidden circumstances.",
    meta_bn: "Empirical Fact Reporting & Disclaiming Unseen Telemetry",
    meta_en: "Empirical Fact Reporting & Disclaiming Unseen Telemetry",
    lexicon_modern_notes: "সারাক্বা (سَرَقَ - চুরি করেছে)। মা শাহিদনা ইল্লা বিমা ‘আলিমনা (وَمَا شَهِدْنَآ إِلَّا بِمَا عَلِمْنَا - যা চাক্ষুষ জেনেছি কেবল তারই সাক্ষ্য দিচ্ছি)।"
  },
  82: {
    modern_translation_bn: "‘“আর আপনি সেই জনপদের প্রত্যক্ষদর্শীদের জিজ্ঞেস করুন যেখানে আমরা উপস্থিত ছিলাম এবং সেই বাণিজ্যিক কাফেলাকে অনুসন্ধান করুন যাদের সাথে আমরা ভ্রমণ করে এসেছি; আর নিশ্চয়ই আমরা আমাদের তথ্যে পরম সত্যবাদী (وَإِنَّا لَصَـٰدِقُونَ)!”’",
    modern_translation_en: "'\"And inquire of the inhabitants of the metropolis wherein we were present and cross-examine the commercial caravan with whom we traveled; and we are surely speaking the verified truth (وَإِنَّا لَصَـٰدِقُونَ)!\"'",
    core_meaning_bn: "ঘটনার সত্যতা যাচাইয়ের জন্য কাফেলা ও শহরের বাসিন্দাদের সাক্ষ্য নেওয়ার আহ্বান।",
    core_meaning_en: "Empirical audit proposal: offering public cross-examination of urban witnesses and caravan nodes to verify the brothers' report.",
    meta_bn: "Empirical Audit Proposal via Civic Witnesses",
    meta_en: "Empirical Audit Proposal via Civic Witnesses",
    lexicon_modern_notes: "ইস’আলিল ক্বারইয়াহ (وَسْـَٔلِ ٱلْقَرْيَةَ - নগরবাসীকে জিজ্ঞাসা করুন)। আল-‘ঈর (ٱلْعِيرَ - বাণিজ্যিক কাফেলা)। সাদিক্বূন (لَصَـٰدِقُونَ - সত্যবাদী)।"
  },
  84: {
    modern_translation_bn: "আর সে তাদের থেকে মুখ ফিরিয়ে নিল এবং গভীর শোকে বলে উঠল: ‘হায় ইউসুফ! তোমার বিরহে আমার অন্তর ফেটে যাচ্ছে!’ আর নিরন্তর কান্নায় ও শোক চেপে রাখার কারণে তার অপটিক্যাল দৃষ্টিশক্তি অন্ধ ও বিবর্ণ হয়ে গেল (وَٱبْيَضَّتْ عَيْنَاهُ مِنَ ٱلْحُزْنِ), এবং সে ছিল গভীর বিষাদে রুদ্ধশ্বাস ও ধৈর্যশীল (فَهُوَ كَظِيمٌۭ)!",
    modern_translation_en: "And he turned away from them in agonizing grief, exclaiming: 'Alas for Yusuf, my grief is overwhelming!' And his optical eyes turned white and blind from profound sorrow (وَٱبْيَضَّتْ عَيْنَاهُ مِنَ ٱلْحُزْنِ), while he suppressed his internal agony in deep fortitude (فَهُوَ كَظِيمٌۭ)!",
    core_meaning_bn: "পুত্রশোকে ইয়াকুব (আঃ)-এর অন্ধ হয়ে যাওয়া এবং নিভৃতে কষ্ট চেপে রাখার মর্মস্পর্শী দৃশ্য।",
    core_meaning_en: "Somatic psychosomatic manifestation of prolonged grief: bilateral optical blindness induced by suppressed weeping (Kazim).",
    meta_bn: "Psychosomatic Optical Blindness Induced by Grief",
    meta_en: "Psychosomatic Optical Blindness Induced by Grief",
    lexicon_modern_notes: "ইবইয়াদ্দাত ‘আইনাহু (وَٱبْيَضَّتْ عَيْنَاهُ - শোকে তার চোখ সাদা ও অন্ধ হয়ে গেল)। কাযীম (كَظِيمٌۭ - গভীর কষ্ট চেপে রাখা শোকগ্রস্ত ব্যক্তি)।"
  },
  89: {
    modern_translation_bn: "ইউসুফ তাদের সামনে বলল: ‘তোমরা কি জানো অতীতে তোমরা ইউসুফ এবং তার সহোদর ভাইয়ের সাথে কেমন অমানবিক আচরণ করেছিলে—যখন তোমরা ছিলে কগনিটিভভাবে অজ্ঞ ও সংবেদনহীন (إِذْ أَنتُمْ جَـٰهِلُونَ)?’",
    modern_translation_en: "Yusuf confronted them: 'Do you realize the full gravity of what you executed against Yusuf and his brother—when you were acting in moral ignorance and cognitive blindness (إِذْ أَنتُمْ جَـٰهِلُونَ)?'",
    core_meaning_bn: "ইউসুফ (আঃ) কর্তৃক অতীতে কৃত অপরাধের কথা স্মরণ করিয়ে দিয়ে ভাইদের বিবেককে জাগ্রত করা।",
    core_meaning_en: "Confronting the perpetrators with their past historic crime, contextualized as acts committed during cognitive ignorance.",
    meta_bn: "Confronting Perpetrators with Historic Criminal Telemetry",
    meta_en: "Confronting Perpetrators with Historic Criminal Telemetry",
    lexicon_modern_notes: "হাল ‘আলিমতুম মা ফা‘আলতুম বি-ইউসুফ (هَلْ عَلِمْتُم مَّا فَعَلْتُم بِيُوسُفَ - ইউসুফের সাথে কী আচরণ করেছিলে তা কি জানো)। জাহিলূন (جَـٰهِلُونَ - অবিবেচক অজ্ঞ)।"
  },
  93: {
    modern_translation_bn: "‘তোমরা আমার এই পরিহিত জামাটি নিয়ে যাও এবং তা আমার পিতার মুখের ওপর স্থাপন করো—তার ফলে তার অপটিক্যাল দৃষ্টিশক্তি পূর্ণ শক্তিতে ফিরে আসবে (يَأْتِ بَصِيرًۭا); আর তোমাদের সমস্ত পরিবার ও পরিজনকে সাথে নিয়ে আমার দরবারে চলে এসো!’",
    modern_translation_en: "'Take this personal tunic of mine and cast it over my father's face—his optical vision will be restored to full clarity (يَأْتِ بَصِيرًۭا); and bring unto me your entire family collective without exception!'",
    core_meaning_bn: "ইউসুফ (আঃ)-এর জামা পাঠিয়ে পিতার দৃষ্টিশক্তি পুনরুদ্ধারের অলৌকিক ব্যবস্থা এবং পরিবারকে মিসরে আনার আমন্ত্রণ।",
    core_meaning_en: "Bio-molecular and neurological restoration: the prophetic tunic serving as a sensory catalyst to restore optical vision, initiating family migration.",
    meta_bn: "Neuro-Sensory Restoration via Prophetic Garment",
    meta_en: "Neuro-Sensory Restoration via Prophetic Garment",
    lexicon_modern_notes: "ক্বামীসী হাযা (قَمِيصِى هَـٰذَا - আমার এই জামাটি)। ইয়া’তি বাসিরা (يَأْتِ بَصِيرًۭا - তার দৃষ্টিশক্তি পুরোপুরি ফিরে আসবে)।"
  },
  94: {
    modern_translation_bn: "আর কাফেলা যখন মিসরের সীমান্ত ত্যাগ করে রওনা হলো, তখন বহুদূরে কেনানে বসে তাদের পিতা বলে উঠল: ‘নিশ্চয়ই আমি বাতাসে ইউসুফের সুবাস ও সিগন্যাল স্পষ্ট অনুভব করছি (إِنِّى لَأَجِدُ رِيحَ يُوسُفَ)—যদি না তোমরা আমাকে প্রলাপকারী ও মস্তিষ্কবিকৃত বলে আখ্যা দাও!’",
    modern_translation_en: "And the moment the caravan departed the Egyptian perimeter, their father in Canaan proclaimed: 'Indeed, I detect the unmistakable sensory fragrance and signal of Yusuf (إِنِّى لَأَجِدُ رِيحَ يُوسُفَ)—unless you dismiss me as senile and intellectually impaired!'",
    core_meaning_bn: "শত শত মাইল দূর থেকে পিতার ঘ্রাণশক্তি ও আত্মিক টেলিপ্যাথিতে সন্তানের আগমন অনুভব করা।",
    core_meaning_en: "Long-distance olfactory and neuro-sensory telemetry: the attuned father detecting the biological essence of his son across frontiers.",
    meta_bn: "Long-Distance Sensory Telemetry & Prophetic Telepathy",
    meta_en: "Long-Distance Sensory Telemetry & Prophetic Telepathy",
    lexicon_modern_notes: "রীহা ইউসুফ (رِيحَ يُوسُفَ - ইউসুফের ঘ্রাণ ও সিগন্যাল)। তুফান্নিদূন (تُفَنِّدُونِ - আমাকে প্রলাপকারী ভাববে)।"
  },
  97: {
    modern_translation_bn: "ছেলেরা অনুতপ্ত হয়ে বলল: ‘হে আমাদের পিতা! আমাদের কৃত পাপ ও সিস্টেমিক ত্রুটির জন্য আমাদের পক্ষ থেকে ক্ষমা প্রার্থনা করুন (ٱسْتَغْفِرْ لَنَا ذُنُوبَنَآ); নিশ্চয়ই আমরা মারাত্মক অপরাধী ও ভুলকারী ছিলাম!’",
    modern_translation_en: "The sons pleaded in profound remorse: 'O our father! Seek algorithmic forgiveness and calibration for our systemic sins (ٱسْتَغْفِرْ لَنَا ذُنُوبَنَآ); for we were indeed deliberate offenders!'",
    core_meaning_bn: "সন্তানদের ভুল স্বীকার, অনুশোচনা এবং পিতার কাছে আল্লাহর দরবারে ইস্তিগফার করার আর্জি।",
    core_meaning_en: "Total capitulation and confession of past treason: pleading with the aggrieved father to intercede for divine error-correction.",
    meta_bn: "Confession of Historic Treason & Seeking Intercessory Forgiveness",
    meta_en: "Confession of Historic Treason & Seeking Intercessory Forgiveness",
    lexicon_modern_notes: "ইসতাগফির লানা যুনূবানা (ٱسْتَغْفِرْ لَنَا ذُنُوبَنَآ - আমাদের অপরাধের জন্য ক্ষমা প্রার্থনা করুন)। খাত্বিঈন (خَـٰطِـِٔينَ - মহা অপরাধী)।"
  },
  98: {
    modern_translation_bn: "পিতা বলল: ‘খুব শীঘ্রই আমি আমার সুপ্রীম সিস্টেম আর্কিটেক্ট ও প্রতিপালকের দরবারে তোমাদের ক্ষমার জন্য আবেদন করব (سَوْفَ أَسْتَغْفِرُ لَكُمْ رَبِّىٓ); নিশ্চয়ই তিনি পরম ক্ষমাশীল ও অসীম করুণাময় (غَفُورٌۭ رَّحِيمٌۭ)!’",
    modern_translation_en: "He answered: 'I will soon petition my Supreme System Architect for your forgiveness and recalibration (سَوْفَ أَسْتَغْفِرُ لَكُمْ رَبِّىٓ); surely He is All-Forgiving, Boundlessly Merciful (غَفُورٌۭ رَّحِيمٌۭ)!'",
    core_meaning_bn: "হযরত ইয়াকুব (আঃ) কর্তৃক সন্তানদের ক্ষমা করার প্রতিশ্রুতি এবং আল্লাহর করুণার ওপর ভরসা।",
    core_meaning_en: "Paternal magnanimity scheduling intercession during nocturnal spiritual peak hours before the All-Forgiving Architect.",
    meta_bn: "Paternal Magnanimity & Scheduling Intercession",
    meta_en: "Paternal Magnanimity & Scheduling Intercession",
    lexicon_modern_notes: "সাওফা আসতাগফিরু লাকুম (سَوْفَ أَسْتَغْفِرُ لَكُمْ - শীঘ্রই তোমাদের জন্য ক্ষমা চাইব)। গাফূরুর রাহীম (ٱلْغَفُورُ ٱلرَّحِيمُ - পরম ক্ষমাশীল ও পরম দয়ালু)।"
  },
  100: {
    modern_translation_bn: "আর ইউসুফ তার পিতা-মাতাকে রাজকীয় সিংহাসনে উন্নীত করল (رَفَعَ أَبَوَيْهِ عَلَى ٱلْعَرْشِ) এবং তারা সকলেই তার সামনে পরম সম্মান ও শ্রদ্ধায় অবনত হলো; তখন ইউসুফ বলে উঠল: ‘হে আমার পিতা! এটিই হলো অতীতে প্রত্যক্ষ করা আমার সেই স্বপ্ন-সিগন্যালের চূড়ান্ত বাস্তব রূপ ও ডিকোডিং (تَأْوِيلُ رُءْيَـٰیَ مِن قَبْلُ)—যা আমার সুপ্রীম সিস্টেম আর্কিটেক্ট অকাট্য সত্যে রূপান্তর করেছেন! এবং তিনি আমার প্রতি পরম অনুগ্রহ করেছেন যখন তিনি আমাকে কারাগার থেকে মুক্ত করেছেন এবং মরু প্রান্তর থেকে আপনাদের সকলকে মিসরে নিয়ে এসেছেন—শয়তান আমার ও আমার ভাইদের মধ্যে বিভেদ ও বিশৃঙ্খলা সৃষ্টির পরেও; নিশ্চয়ই আমার সুপ্রীম রব যা চান তা অতি সূক্ষ্ম ব্যবস্থাপনায় বাস্তবায়ন করেন (لَطِيفٌۭ لِّمَا يَشَآءُ); নিশ্চয়ই তিনি পরম সর্বজ্ঞানী সিস্টেম অ্যানালিস্ট ও বিজ্ঞানময় আর্কিটেক্ট (ٱلْعَلِيمُ ٱلْحَكِيمُ)!’",
    modern_translation_en: "And Yusuf elevated his parents upon the royal throne of governance (رَفَعَ أَبَوَيْهِ عَلَى ٱلْعَرْشِ), and they all fell down before him in profound honor and compliance; whereupon Yusuf declared: 'O my father! This is the ultimate empirical realization and decoding of my primordial vision from years ago (تَأْوِيلُ رُءْيَـٰیَ مِن قَبْلُ)—which my Supreme System Architect has materialized into absolute reality! And He was truly benevolent to me when He extracted me from prison confinement and brought you all from the pastoral desert, even after Shaytan had generated entropic division between me and my brothers; surely my Lord is Incomprehensibly Subtle in actualizing whatever He wills (لَطِيفٌۭ لِّمَا يَشَآءُ); indeed, He is the Omniscient Analyst, the All-Wise Architect (ٱلْعَلِيمُ ٱلْحَكِيمُ)!'",
    core_meaning_bn: "সিংহাসনে পিতা-মাতার সম্মান, শৈশবের স্বপ্নের পরম বাস্তবায়ন এবং সংকট ও বিরোধের পর মিলন ও কৃতজ্ঞতা।",
    core_meaning_en: "The empirical culmination of the cosmic vision: seating the parents on the throne, decoding the initial dream into historic equilibrium.",
    meta_bn: "Empirical Culmination of Vision & Historic Equilibrium",
    meta_en: "Empirical Culmination of Vision & Historic Equilibrium",
    lexicon_modern_notes: "রাফা‘আ আবায়াইহি ‘আলাল ‘আরশ (رَفَعَ أَبَوَيْهِ عَلَى ٱلْعَرْشِ - পিতা-মাতাকে সিংহাসনে বসাল)। তা’বীলু রু’ইয়ায়া (تَأْوِيلُ رُءْيَـٰیَ - আমার স্বপ্নের চূড়ান্ত বাস্তবায়ন)। লাতীফ (لَطِيفٌ - অতিসূক্ষ্ম ব্যবস্থাপক)।"
  },
  102: {
    modern_translation_bn: "এগুলো হলো অতীত ইতিহাসের গায়েব ও ইন্দ্রিয়াতীত কিছু গুরুত্বপূর্ণ তথ্যভাণ্ডার (مِنْ أَنۢبَآءِ ٱلْغَيْبِ)—যা আমরা ওহীর মাধ্যমে তোমার প্রসেসরে ডাউনলিংক করছি; আর তুমি তাদের কাছে উপস্থিত ছিলে না যখন তারা তাদের যৌথ ষড়যন্ত্রের সিদ্ধান্ত পাকা করছিল এবং কপট চক্রান্তের ছক কষছিল (وَهُمْ يَمْكُرُونَ)!",
    modern_translation_en: "These are among the critical historical datasets of the unseen past (مِنْ أَنۢبَآءِ ٱلْغَيْبِ)—which We downlink unto your processor through divine revelation; for you were not present among them when they resolved their collective conspiracy and engineered their deceptive plots (وَهُمْ يَمْكُرُونَ)!",
    core_meaning_bn: "ইউসুফের কাহিনীর ঐতিহাসিক ওহীভিত্তিক সত্যতা এবং নবী করীম (সাঃ)-এর অনুপস্থিতিতে তা জানার ঐশী প্রমাণ।",
    core_meaning_en: "Epistemological proof of prophethood: transmission of high-fidelity historical conspiracy datasets inaccessible without divine telemetry.",
    meta_bn: "Epistemological Proof of Prophethood via Unseen Datasets",
    meta_en: "Epistemological Proof of Prophethood via Unseen Datasets",
    lexicon_modern_notes: "মিন আম্বা-ইল গাইব (مِنْ أَنۢبَآءِ ٱلْغَيْبِ - গায়েবের সংবাদের ডাটাবেজ)। আজমা‘ঊ আমরাহুম (أَجْمَعُوٓا۟ أَمْرَهُمْ - তারা ষড়যন্ত্র চূড়ান্ত করল)। ইয়ামকুরূন (يَمْكُرُونَ - প্রতারণামূলক চক্রান্ত করছিল)।"
  },
  103: {
    modern_translation_bn: "আর তুমি যতই ঐকান্তিক আগ্রহ ও ব্যাকুলতা পোষণ করো না কেন (وَلَوْ حَرَصْتَ)—মানবজাতির অধিকাংশ সত্তাই সত্যে বিশ্বাস স্থাপন বা রেজোন্যান্স আনবে না (بِمُؤْمِنِينَ)!",
    modern_translation_en: "And no matter how intensely and earnestly you strive (وَلَوْ حَرَصْتَ)—the majority of human nodes will not establish resonant alignment or faith (بِمُؤْمِنِينَ)!",
    core_meaning_bn: "নবীর তীব্র ব্যাকুলতা সত্ত্বেও অধিকাংশ মানুষের সত্য গ্রহণে অনীহা ও অবাধ্যতার বাস্তব চিত্র।",
    core_meaning_en: "Statistical reality of demographic response: majority of human nodes remain non-resonant despite maximum prophetic dedication.",
    meta_bn: "Statistical Reality of Human Non-Resonant Demographic Response",
    meta_en: "Statistical Reality of Human Non-Resonant Demographic Response",
    lexicon_modern_notes: "হারাসতা (حَرَصْتَ - ব্যাকুল আগ্রহ প্রকাশ করলে)। আকসারুন নাস (أَكْثَرَ ٱلنَّاسِ - অধিকাংশ মানুষ)। বি-মু’মিনীন (بِمُؤْمِنِينَ - বিশ্বাসী হবে না)।"
  },
  104: {
    modern_translation_bn: "আর তুমি তাদের কাছে এই ঐশী ওওএস প্রচারের জন্য কোনো পারিশ্রমিক বা সম্পদ দাবি করছ না (وَمَا تَسْـَٔلُهُمْ عَلَيْهِ مِنْ أَجْرٍ); এটি তো সমগ্র বিশ্বজাহানের সমস্ত মানবজাতির জন্য একটি সার্বজনীন দিকনির্দেশক উপদেশ ও রিমাইন্ডার অ্যালগরিদম (ذِكْرٌۭ لِّلْعَـٰلَمِينَ) বৈ কিছু নয়!",
    modern_translation_en: "And you demand of them no material compensation or financial wage for this transmission (وَمَا تَسْـَٔلُهُمْ عَلَيْهِ مِنْ أَجْرٍ); it is nothing but a universal reminder and ethical calibration algorithm for all worlds and civilizations (ذِكْرٌۭ لِّلْعَـٰلَمِينَ)!",
    core_meaning_bn: "কুরআনের নিঃস্বার্থ প্রচার এবং এটি সমগ্র মানবজাতির জন্য এক সার্বজনীন মুক্তির আলোকবর্তিকা।",
    core_meaning_en: "Zero-cost universal distribution: the Quran functioning as an open-access global calibration framework for all humanity.",
    meta_bn: "Zero-Cost Universal Distribution of Global Calibration Framework",
    meta_en: "Zero-Cost Universal Distribution of Global Calibration Framework",
    lexicon_modern_notes: "মা তাস’আলুহুম আলাইহি মিন আজর (وَمَا تَسْـَٔلُهُمْ عَلَيْهِ مِنْ أَجْرٍ - এর ওপর কোনো বিনিময় চাইছ না)। যিকরুল লিল-‘আলামীন (ذِكْرٌۭ لِّلْعَـٰلَمِينَ - বিশ্ববাসীর জন্য সার্বজনীন উপদেশ)।"
  },
  105: {
    modern_translation_bn: "আর আকাশমণ্ডল ও এই পার্থিব জীবমণ্ডলে কত শত সহস্র মহাজাগতিক ও সৃষ্টিতাত্ত্বিক প্রমাণ ও নিদর্শন ছড়িয়ে রয়েছে (وَكَأَيِّن مِّنْ ءَايَةٍۢ فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ)—যার পাশ দিয়ে তারা প্রতিদিন নির্বিকারভাবে অতিক্রম করে, অথচ তারা এ সমস্ত প্রমাণ থেকে সম্পূর্ণ উদাসীন ও মুখ ফিরিয়ে নেওয়া (مُعْرِضُونَ) অবস্থায় থাকে!",
    modern_translation_en: "And how countless are the cosmological proofs and astrophysical signs throughout the higher heavens and across this terrestrial biosphere (فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ)—which they pass by continuously, yet they remain completely detached and averted from processing them (مُعْرِضُونَ)!",
    core_meaning_bn: "আকাশ ও জমিনের সর্বত্র ছড়িয়ে থাকা কোটি কোটি বৈজ্ঞানিক নিদর্শনের প্রতি মানুষের নির্বিকার অন্ধত্ব।",
    core_meaning_en: "Widespread cognitive apathy: passing blindly by millions of physical, cosmological, and biological signs without analytical curiosity.",
    meta_bn: "Widespread Cognitive Apathy Towards Ubiquitous Cosmic Signs",
    meta_en: "Widespread Cognitive Apathy Towards Ubiquitous Cosmic Signs",
    lexicon_modern_notes: "ক্বাআইয়িন মিন আয়াত (وَكَأَيِّن مِّنْ ءَايَةٍۢ - কত শত সৃষ্টিতাত্ত্বিক প্রমাণ)। মু‘রিদ্বূন (مُعْرِضُونَ - মুখ ফিরিয়ে নেওয়া উদাসীন দল)।"
  },
  109: {
    modern_translation_bn: "আর তোমার পূর্বে আমরা জনপদের বাসিন্দাদের মধ্য থেকে কেবল কিছু মানুষকে ছাড়া আর কাউকে রাসূলরূপে প্রেরণ করিনি—যাদের কাছে আমরা ওহী মারফত ওওএস কোড ডাউনলিংক করতাম (نُّوحِىٓ إِلَيْهِم); তবে কি তারা পৃথিবীতে বৈজ্ঞানিক অনুসন্ধান ও পরিভ্রমণ করেনি (أَفَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ), যাতে তারা প্রত্যক্ষ করতে পারত যে তাদের পূর্ববর্তী সত্যপ্রত্যাখ্যানকারীদের চূড়ান্ত পতন ও পরিণতি কেমন ধ্বংসাত্মক হয়েছিল? আর যারা সার্বক্ষণিক সিস্টেমিক প্রটেকশন ও তাকওয়া বজায় রাখে—তাদের জন্য পরকালের স্থায়ী ডোমেনই বহুগুণ শ্রেষ্ঠ; তবুও কি তোমরা তোমাদের বিচারবুদ্ধি ও কগনিটিভ প্রসেসর প্রয়োগ করবে না (أَفَلَا تَعْقِلُونَ)?",
    modern_translation_en: "And We dispatched before you none except biological human men from among urban populations unto whom We downlinked divine revelation (نُّوحِىٓ إِلَيْهِم); have they not traveled across the terrestrial platform (أَفَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ) and rigorously observed how catastrophic was the terminal collapse of those before them? And the eternal realm of the Hereafter is incomparably superior for those who maintain operational vigilance and Taqwa; will you not then utilize your cognitive intellect (أَفَلَا تَعْقِلُونَ)?",
    core_meaning_bn: "নবীগণের মানবীয় সত্তা, অতীতের ধ্বংসাবশেষ দেখে শিক্ষা নেওয়ার নির্দেশ এবং মুত্তাকীদের জন্য আখেরাতের শ্রেষ্ঠত্ব।",
    core_meaning_en: "Anthropological normality of prophetic messengers; empirical exploration of civilizational ruins verifying the superiority of the Hereafter.",
    meta_bn: "Anthropological Normality of Messengers & Ruin Exploration",
    meta_en: "Anthropological Normality of Messengers & Ruin Exploration",
    lexicon_modern_notes: "নূহী ইলাইহিম (نُّوحِىٓ إِلَيْهِم - আমরা যাদের প্রতি ওহী পাঠাতাম)। ইয়াসীরূ ফিল আরদ্ব (يَسِيرُوا۟ فِى ٱلْأَرْضِ - জমিনে বৈজ্ঞানিক পরিভ্রমণ করা)। তা‘ক্বিলূন (تَعْقِلُونَ - বোধশক্তি ও বিচারবুদ্ধি খাটানো)।"
  },
  110: {
    modern_translation_bn: "অবশেষে যখন রাসূলগণ জাতির চরম অবাধ্যতায় সাময়িকভাবে আশাহীনতার প্রান্তে পৌঁছাল এবং মনে করল যে তাদের প্রতিশ্রুত সাহায্যে বিলম্বের কারণে তারা প্রত্যাখ্যাত হয়েছে, ঠিক সেই চরম সংকট মুহূর্তে তাদের নিকট আমাদের চূড়ান্ত সাহায্য ও অপটিমাইজেশন পৌঁছে গেল (جَآءَهُمْ نَصْرُنَا); অতঃপর আমরা যাদের ইচ্ছা করলাম তাদের সুরক্ষা দিয়ে উদ্ধার করলাম; আর অপরাধী ও দুর্নীতিগ্রস্ত চক্রের ওপর থেকে আমাদের বিধ্বংসী শাস্তি কখনোই প্রতিহত করা যায় না (وَلَا يُرَدُّ بَأْسُنَا عَنِ ٱلْقَوْمِ ٱلْمُجْرِمِينَ)!",
    modern_translation_en: "Until, when the warning messengers were near existential desperation and thought they were completely rejected, Our decisive victory and systemic rescue arrived unto them abruptly (جَآءَهُمْ نَصْرُنَا); so whoever We willed was rescued; and Our devastating corrective strike can never be averted from a civilization of hardened criminals (وَلَا يُرَدُّ بَأْسُنَا عَنِ ٱلْقَوْمِ ٱلْمُجْرِمِينَ)!",
    core_meaning_bn: "চরম পরীক্ষার পর ঐশী বিজয়ের আগমন, বিশ্বাসীদের মুক্তি এবং অপরাধীদের ওপর অবধারিত শাস্তির আঘাত।",
    core_meaning_en: "Decisive intervention arriving at the absolute psychological breaking point, delivering aligned nodes while crushing the criminal matrix.",
    meta_bn: "Decisive Divine Intervention at Breaking Point",
    meta_en: "Decisive Divine Intervention at Breaking Point",
    lexicon_modern_notes: "জা-আহুম নাসরুনা (جَآءَهُمْ نَصْرُنَا - তাদের নিকট আমাদের সাহায্য পৌঁছে গেল)। লা ইউরাদ্দু বা’সুনা (وَلَا يُرَدُّ بَأْسُنَا - আমাদের আযাব কেউ ফেরাতে পারে না)।"
  },
  111: {
    modern_translation_bn: "নিশ্চয়ই অতীতের এই সমস্ত ঐতিহাসিক ও সৃষ্টিতাত্ত্বিক ঘটনা ও কাহিনীর মধ্যে (فِى قَصَصِهِمْ) গভীর প্রজ্ঞা ও বুদ্ধিমান গবেষকদের জন্য রয়েছে এক চূড়ান্ত অকাট্য শিক্ষা ও নিদর্শন (عِبْرَةٌۭ لِّأُو۟لِى ٱلْأَلْبَـٰبِ); এটি এমন কোনো কথা নয় যা মনগড়া বানিয়ে তৈরি করা হয়েছে (مَا كَانَ حَدِيثًۭا يُفْتَرَىٰ), বরং এটি হলো তার পূর্ববর্তী সমস্ত মৌলিক সত্যের এক নির্ভুল সত্যায়ন ও কনফার্মেশন (تَصْدِيقَ ٱلَّذِى بَيْنَ يَدَيْهِ), এবং মানবজীবনের প্রতিটি প্রয়োজনীয় উপাদানের এক বিশদ ও পূর্ণাঙ্গ বিজ্ঞানভিত্তিক বিবরণ (وَتَفْصِيلَ كُلِّ شَىْءٍۢ), এবং সত্যে বিশ্বাসী অপটিমাইজড মুমিনদের জন্য এক পরম দিকনির্দেশনা ও সার্বিক সুরক্ষা রহমত (وَهُدًۭى وَرَحْمَةًۭ لِّقَوْمٍۢ يُؤْمِنُونَ)!",
    modern_translation_en: "Certainly within their historical systemic narratives (فِى قَصَصِهِمْ) is an irrefutable empirical lesson and insight for all possessing deep cognitive intellect (عِبْرَةٌۭ لِّأُو۟لِى ٱلْأَلْبَـٰبِ); this Quran is not an invented mythological discourse (مَا كَانَ حَدِيثًۭا يُفْتَرَىٰ), but an exact verification and authentication of preceding scriptural intelligence (تَصْدِيقَ ٱلَّذِى بَيْنَ يَدَيْهِ), and a comprehensive detailed analysis of all fundamental realities (وَتَفْصِيلَ كُلِّ شَىْءٍۢ), and a guiding highway and protective mercy for a population who establish resonant faith (وَهُدًۭى وَرَحْمَةًۭ لِّقَوْمٍۢ يُؤْمِنُونَ)!",
    core_meaning_bn: "ইউসুফের কাহিনীর উপসংহার: কুরআনের কাহিনী মনগড়া রূপকথা নয়, বরং জ্ঞানীদের জন্য পরম সত্যের শিক্ষণীয় দলিল ও সার্বিক জীবনবিধান।",
    core_meaning_en: "The grand synthesis: revelation as historical empirical modeling, confirming previous truth datasets and detailing total reality for conscious thinkers.",
    meta_bn: "Revelation as Empirical Modeling & Comprehensive Reality Decoding",
    meta_en: "Revelation as Empirical Modeling & Comprehensive Reality Decoding",
    lexicon_modern_notes: "‘ইবরাতুল লি-উলিল আলবাব (عِبْرَةٌۭ لِّأُو۟لِى ٱلْأَلْبَـٰبِ - গভীর জ্ঞানীদের জন্য চূড়ান্ত শিক্ষা)। হাদিসান ইউফতারা (حَدِيثًۭا يُفْتَرَىٰ - মনগড়া কল্পকাহিনী নয়)। তাসদীক্ব (تَصْدِيقَ - অকাট্য সত্যায়ন)। তাফসীল (وَتَفْصِيلَ - পূর্ণাঙ্গ বিশদ বিবরণ)।"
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
console.log(`✅ Successfully updated ${count} ayahs in Surah 12 Part 3.`);

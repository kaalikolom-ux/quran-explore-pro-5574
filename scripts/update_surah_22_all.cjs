const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/22.json');
const surahData = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "হে মানবজাতি! তোমরা তোমাদের প্রতিপালকের সার্বভৌম নীতি ও মহাজাগতিক বিধানের প্রতি পরম সচেতন ও সতর্ক থাকো (ٱتَّقُوا۟ رَبَّكُمْ); নিশ্চয়ই মহাপ্রলয়ের তীব্র টেকটোনিক ও কসমিক ভূকম্পন এক চরম ভয়াবহ ও অভূতপূর্ব মহাবিপর্যয় (إِنَّ زَلْزَلَةَ ٱلسَّاعَةِ شَىْءٌ عَظِيمٌ)!",
    modern_translation_en: "O humanity! Remain profoundly conscious of your Sustaining Lord (ٱتَّقُوا۟ رَبَّكُمْ); indeed, the seismic cataclysm and gravitational disruption of the terminal Hour is a colossal phenomenon (إِنَّ زَلْزَلَةَ ٱلسَّاعَةِ شَىْءٌ عَظِيمٌ)!",
    core_meaning_bn: "মহাপ্রলয়কালীন বৈশ্বিক ভূকম্পন ও মহাজাগতিক বিপর্যয়ের অভূতপূর্ব তীব্রতা এবং তাকওয়ার নির্দেশ।",
    core_meaning_en: "Eschatological seismic resonance: the terminal seismic rupture of the planet (Zalzalat as-Sa'ah) represents an absolute macroscopic disruption.",
    meta_bn: "Eschatological Seismic Resonance and Terminal Disruption",
    meta_en: "Eschatological Seismic Resonance and Terminal Disruption",
    lexicon_modern_notes: "যালযালাতাস সা‘আহ (زَلْزَلَةَ ٱلسَّاعَةِ - মহাপ্রলয়কালীন ভূকম্পন ও টেকটোনিক আলোড়ন)। শাইয়ুন ‘আযীম (شَىْءٌ عَظِيمٌ - মহা বিরাট ও অভূতপূর্ব বিষয়)।"
  },
  4: {
    modern_translation_bn: "শয়তানের ব্যাপারে এই অলঙ্ঘনীয় প্রাকৃতিক নিয়ম সাব্যস্ত রয়েছে যে: যে ব্যক্তি তাকে আদর্শ ও অভিভাবক হিসেবে গ্রহণ করবে (أَنَّهُۥ مَن تَوَلَّاهُ), সে অবশ্যই তাকে পথভ্রষ্ট করবে (فَأَنَّهُۥ يُضِلُّهُۥ) এবং তাকে প্রজ্বলিত অগ্নির লেলিহান শাস্তির দিকে টেনে নিয়ে যাবে (وَيَهْدِيهِ إِلَىٰ عَذَابِ ٱلسَّعِيرِ)!",
    modern_translation_en: "It is systematically decreed concerning the deceptive force (Satan) that whoever aligns allegiance unto it (أَنَّهُۥ مَن تَوَلَّاهُ), it will inexorably misguide him (فَأَنَّهُۥ يُضِلُّهُۥ) and direct his trajectory into the agonizing retribution of the blazing inferno (وَيَهْدِيهِ إِلَىٰ عَذَابِ ٱلسَّعِيرِ)!",
    core_meaning_bn: "শয়তানি প্ররোচনা অনুসরণের অবশ্যম্ভাবী পরিণতি: বিভ্রান্তি এবং জ্বলন্ত শাস্তির দিকে ধ্বংসাত্মক পতন।",
    core_meaning_en: "Deterministic vector of corrupting influence: yielding to destructive cognitive patterns (Satan) inexorably drives systemic deviance and thermal torment (Sa'eer).",
    meta_bn: "Deterministic Vector of Destructive Cognition",
    meta_en: "Deterministic Vector of Destructive Cognition",
    lexicon_modern_notes: "মান তাওয়াল্লাহু (مَن تَوَلَّاهُ - যে তাকে পৃষ্ঠপোষক বা পথপ্রদর্শক মানল)। ‘আযাবিস সা‘ঈর (عَذَابِ ٱلسَّعِيرِ - প্রজ্বলিত অগ্নির শাস্তি)।"
  },
  5: {
    modern_translation_bn: "হে মানবজাতি! তোমরা যদি মৃত্যুর পর পুনরুত্থানের জৈবিক প্রক্রিয়ায় সন্দিহান হও, তবে অনুধাবন করে দেখো—আমি তোমাদের আদি উৎস সৃষ্টি করেছি অজৈব মৃত্তিকা থেকে (مِّن تُرَابٍۢ), অতঃপর পুষ্টিবাহী শুক্রবিন্দু হতে (مِّن نُّطْفَةٍۢ), অতঃপর জরায়ুতে সংলগ্ন ব্লাস্টোসিস্ট বা কোষের ঝুলন্ত পিণ্ড থেকে (مِّنْ عَلَقَةٍۢ), অতঃপর কোষীয় অঙ্গসংস্থানে পূর্ণ বিকশিত বা অপূর্ণ মাংসপিণ্ডের ভ্রূণাবস্থা হতে (مِّن مُّضْغَةٍۢ مُّخَلَّقَةٍۢ وَغَيْرِ مُخَلَّقَةٍۢ)—যাতে আমি তোমাদের কাছে আমার পরম সৃজনশীল বিজ্ঞান সুস্পষ্টভাবে উন্মোচন করতে পারি (لِّنُبَيِّنَ لَكُمْ); আর আমি একটি নির্দিষ্ট কালসীমা পর্যন্ত মাতৃগর্ভের নিরাপদ আশ্রয়ে যাকে ইচ্ছা সুদৃঢ়ভাবে স্থিতিশীল রাখি (وَنُقِرُّ فِى ٱلْأَرْحَامِ مَا نَشَآءُ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى), অতঃপর তোমাদের ভূমিষ্ঠ করি নবজাতক শিশুরূপে (ثُمَّ نُخْرِجُكُمْ طِفْلًۭا), অতঃপর তোমরা উপনীত হও তোমাদের পূর্ণ শারীরিক ও মানসিক শক্তিমত্তার যৌবনে (ثُمَّ لِتَبْلُغُوٓا۟ أَشُدَّكُمْ); আর তোমাদের মধ্যে কারো ঘটে অকাল জৈবিক মৃত্যু, আবার কাউকে ফিরিয়ে নেওয়া হয় সবচেয়ে অবক্ষয়িত চরম দুর্বল বার্ধক্যে—যাতে সে বিপুল জ্ঞান লাভের পরেও একপর্যায়ে স্মৃতিহীন ও জ্ঞানহীন হয়ে পড়ে (لِكَيْلَا يَعْلَمَ مِنۢ بَعْدِ عِلْمٍۢ شَيْـًۭٔا); আর তোমরা শুষ্ক ও নিষ্প্রাণ ভূখণ্ডকে দেখতে পাও—অতঃপর যখন আমি তার ওপর মেঘ থেকে বারিধারা বর্ষণ করি, তখন তা প্রাণবন্ত শক্তিতে স্পন্দিত হয়, আর্দ্রতায় স্ফীত হয় এবং ধারণাতীত সৌন্দর্যময় জোড়ায় জোড়ায় বিচিত্র উদ্ভিদকুলের প্রস্ফুটন ঘটায় (وَٱهْتَزَّتْ وَرَبَتْ وَأَنۢبَتَتْ مِن كُلِّ زَوْجٍۭ بَهِيجٍۢ)!",
    modern_translation_en: "O mankind! If you are in skepticism regarding biological resurrection, then reflect: We created your primeval matrix from mineral soil (مِّن تُرَابٍۢ), then from a sperm-drop gamete (مِّن نُّطْفَةٍۢ), then from an adhering embryonic blastocyst (مِّنْ عَلَقَةٍۢ), then from an embryonic tissue mass both differentiated and undifferentiated (مِّن مُّضْغَةٍۢ مُّخَلَّقَةٍۢ وَغَيْرِ مُخَلَّقَةٍۢ), that We might make Our creative biophysics manifest unto you (لِّنُبَيِّنَ لَكُمْ); and We establish within maternal wombs whatever We determine for an appointed gestational term (وَنُقِرُّ فِى ٱلْأَرْحَامِ مَا نَشَآءُ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى), then We bring you forth as viable infants (ثُمَّ نُخْرِجُكُمْ طِفْلًۭا), that you may ultimately attain the apex of your physical and cognitive maturity (ثُمَّ لِتَبْلُغُوٓا۟ أَشُدَّكُمْ); and among you are those whose biological lifespan ceases early, while others are remanded to the most decrepit geriatric degeneration so that they retain zero recollection after having possessed extensive knowledge (لِكَيْلَا يَعْلَمَ مِنۢ بَعْدِ عِلْمٍۢ شَيْـًۭٔا); and you observe the arid, lifeless soil, but when We precipitate atmospheric water upon it, it vibrates with biological activation, swells through hydration, and germinates pairs of radiant flora in exuberant diversity (وَٱهْتَزَّتْ وَرَبَتْ وَأَنۢبَتَتْ مِن كُلِّ زَوْجٍۭ بَهِيجٍۢ)!",
    core_meaning_bn: "মানব ভ্রূণতত্ত্বের পর্যায়ক্রমিক বিকাশ, নিউরো-কগনিটিভ বার্ধক্য এবং বৃষ্টিতে শুষ্ক মৃত্তিকার পুনরুজ্জীবনের মাধ্যমে পুনরুত্থানের অকাট্য জৈবিক প্রমাণ।",
    core_meaning_en: "Masterclass in human embryology, geriatric neural senescence, and soil biological revitalization: demonstrating resurrection mechanics through empirical developmental biology and botanical hydration.",
    meta_bn: "Embryological Differentiation, Geriatric Senescence, and Soil Hydration",
    meta_en: "Embryological Differentiation, Geriatric Senescence, and Soil Hydration",
    lexicon_modern_notes: "নুতফাহ, ‘আলাক্বাহ, মুদগাহ মুখাল্লাক্বাহ ওয়া গাইরা মুখাল্লাক্বাহ (نُّطْفَةٍۭ، عَلَقَةٍۭ، مُّضْغَةٍۭ مُّخَلَّقَةٍۭ - জননকোষ, জরায়ুতে গ্রথিত ঝুলন্ত পিণ্ড, ডিফারেনশিয়েটেড ও আন-ডিফারেনশিয়েটেড ভ্রূণকলা)। ইহতাযযাত ওয়া রাবাত (ٱهْتَزَّتْ وَرَبَتْ - অণুজীব ও আর্দ্রতায় স্পন্দিত ও ফুলে ফেঁপে উঠল)।"
  },
  13: {
    modern_translation_bn: "সে এমন এক সত্তাকে ডাকে ও অবলম্বন করে যার ক্ষতির সম্ভাবনা তার সম্ভাব্য উপকারের চেয়ে বহুগুণ নিকটবর্তী (يَدْعُوا۟ لَمَن ضَرُّهُۥٓ أَقْرَبُ مِن نَّفْعِهِۦ); কতই না নিকৃষ্ট অভিভাবক এই মিথ্যা শক্তি, আর কতই না দুর্দশাগ্রস্ত এই সহযোগী (لَبِئْسَ ٱلْمَوْلَىٰ وَلَبِئْسَ ٱلْعَشِيرُ)!",
    modern_translation_en: "He invokes that whose net harm is vastly more immediate than any elusive benefit (يَدْعُوا۟ لَمَن ضَرُّهُۥٓ أَقْرَبُ مِن نَّفْعِهِۦ); how wretched an illusory protector and how disastrous an intimate associate (لَبِئْسَ ٱلْمَوْلَىٰ وَلَبِئْسَ ٱلْعَشِيرُ)!",
    core_meaning_bn: "মিথ্যা দেবদেবী ও পথভ্রষ্টদের উপাসনার ক্ষতিকর প্রকৃতি—উপকারের চেয়ে ক্ষতিই অতি নিকট।",
    core_meaning_en: "Negative net utility of idolatry: false dependencies yield immediate entropy and damage rather than sustainable benefit, proving catastrophic alliances.",
    meta_bn: "Negative Utility and Toxic Alliances",
    meta_en: "Negative Utility and Toxic Alliances",
    lexicon_modern_notes: "দ্বর্রুহূ আক্বারাবু মিন নাফ‘ইহী (ضَرُّهُۥٓ أَقْرَبُ مِن نَّفْعِهِۦ - যার ক্ষতি তার উপকারের চেয়েও নিকটবর্তী)। আল-‘আশীর (ٱلْعَشِيرُ - ঘনিষ্ঠ সহচর/সঙ্গী)।"
  },
  20: {
    modern_translation_bn: "যা দিয়ে তাদের উদরের অভ্যন্তরে যা রয়েছে তা এবং তাদের বহিরাবরণী ত্বককে সম্পূর্ণ গলিয়ে নিঃশেষ করে দেওয়া হবে (يُصْهَرُ بِهِۦ مَا فِى بُطُونِهِمْ وَٱلْجُلُودُ)!",
    modern_translation_en: "Whereby whatever biological matter is within their visceral organs and their cutaneous dermal layers will be thoroughly liquefied under extreme thermal heat (يُصْهَرُ بِهِۦ مَا فِى بُطُونِهِمْ وَٱلْجُلُودُ)!",
    core_meaning_bn: "চরম তাপীয় শক্তিতে উদরস্থ অঙ্গপ্রত্যঙ্গ ও ত্বকের গলন ও ধ্বংস।",
    core_meaning_en: "Visceral and cutaneous liquefaction: extreme thermal dissolution (Yush-haru) disintegrating abdominal organs and epidermal nerve pain layers.",
    meta_bn: "Visceral Liquefaction and Cutaneous Dissolution",
    meta_en: "Visceral Liquefaction and Cutaneous Dissolution",
    lexicon_modern_notes: "ইউসহাবু বিহী (يُصْهَرُ بِهِۦ - যা দিয়ে তাপে গলিয়ে দেওয়া হবে / তরলীকরণ)। আল-জুলূদ (وَٱلْجُلُودُ - চামড়া বা ত্বকীয় স্তরসমূহ)।"
  },
  21: {
    modern_translation_bn: "আর তাদের তীব্র দণ্ডপ্রয়োগের জন্য সেখানে প্রস্তুত থাকবে প্রকাণ্ড লৌহনির্মিত মুগুর ও ভারী হাতুড়িসদৃশ শক্তি (وَلَهُم مَّقَٰمِعُ مِنْ حَدِيدٍ)!",
    modern_translation_en: "And for their physical containment and crushing are massive maces forged of high-density iron (وَلَهُم مَّقَٰمِعُ مِنْ حَدِيدٍ)!",
    core_meaning_bn: "লোহার ভারী মুগুরের মাধ্যমে জাহান্নামীদের কঠোর নিয়ন্ত্রণ ও অবদমন।",
    core_meaning_en: "Heavy metallurgical containment: dense iron implements (Maqami'u min hadeed) delivering blunt kinetic force to enforce punitive confinement.",
    meta_bn: "Heavy Metallurgical Containment and Kinetic Force",
    meta_en: "Heavy Metallurgical Containment and Kinetic Force",
    lexicon_modern_notes: "মাক্বামি‘উ মিন হাদীদ (مَّقَٰمِعُ مِنْ حَدِيدٍ - লোহার হাতুড়ি বা মুগুর, চরম আঘাতের উপকরণ)।"
  },
  22: {
    modern_translation_bn: "যখনই তারা চরম যন্ত্রণার দমবন্ধ তীব্রতায় সেই অগ্নিকুণ্ড থেকে বের হয়ে আসতে চাইবে, তখনই তাদের পুনরায় এর গভীরে ঠেলে দেওয়া হবে এবং বলা হবে: ‘দহনকারী মহাজ্বালার ধ্বংসাত্মক তীব্রতা আস্বাদন করতে থাকো (كُلَّمَآ أَرَادُوٓا۟ أَن يَخْرُجُوا۟ مِنْهَا مِنْ غَمٍّ أُعِيدُوا۟ فِيهَا وَذُوقُوا۟ عَذَابَ ٱلْحَرِيقِ)!’",
    modern_translation_en: "Whenever they attempt to break out from its confinement due to suffocating torment, they are forced back into its depths and told: 'Taste the sustained retribution of the incinerating blaze (كُلَّمَآ أَرَادُوٓا۟ أَن يَخْرُجُوا۟ مِنْهَا مِنْ غَمٍّ أُعِيدُوا۟ فِيهَا وَذُوقُوا۟ عَذَابَ ٱلْحَرِيقِ)!''",
    core_meaning_bn: "জাহান্নামের আবদ্ধ ফাঁদ থেকে পলায়নের সম্পূর্ণ অসম্ভবতা ও বারবার প্রত্যাবর্তিত হওয়ার শাস্তি।",
    core_meaning_en: "Inescapable thermodynamic trap: recursive re-confinement prevents escape from incinerating equilibrium (Al-Hareeq).",
    meta_bn: "Inescapable Recursive Confinement and Incineration",
    meta_en: "Inescapable Recursive Confinement and Incineration",
    lexicon_modern_notes: "মিন গাম্মিন উ‘ঈদূ ফীহা (مِن غَمٍّ أُعِيدُوا۟ فِيهَا - তীব্র যন্ত্রণা ও বিষাদ থেকে বের হতে চাইলে পুনরায় ফিরিয়ে দেওয়া হবে)। ‘আযাবাল হারীক্ব (عَذَابَ ٱلْحَرِيقِ - দহনকারী অগ্নির জ্বলন্ত শাস্তি)।"
  },
  24: {
    modern_translation_bn: "আর তাদের পরিচালিত করা হয়েছিল নির্মল, সত্যনিষ্ঠ ও পবিত্রতম বাক্যের দিকে (وَهُدُوٓا۟ إِلَى ٱلطَّيِّبِ مِنَ ٱلْقَوْلِ), এবং তাদের পথপ্রদর্শন করা হয়েছিল চিরপ্রশংসিত প্রতিপালকের ভারসাম্যপূর্ণ সরল রাজপথের দিকে (وَهُدُوٓا۟ إِلَىٰ صِرَٰطِ ٱلْحَمِيدِ)!",
    modern_translation_en: "And they were guided unto pure, coherent, and constructive discourse (وَهُدُوٓا۟ إِلَى ٱلطَّيِّبِ مِنَ ٱلْقَوْلِ), and they were directed unto the straight path of the Universally Praiseworthy Lord (وَهُدُوٓا۟ إِلَىٰ صِرَٰطِ ٱلْحَمِيدِ)!",
    core_meaning_bn: "জান্নাতবাসীদের পবিত্র বাক্য ও প্রশংসিত আল্লাহর সুষম সরল পথে পরিচালিত হওয়ার সৌভাগ্য।",
    core_meaning_en: "Linguistic purity and harmonious alignment: guidance toward optimal ethical speech (At-Tayyib min al-qawl) and the sovereign highway of the Praiseworthy (Sirat al-Hameed).",
    meta_bn: "Ethical Linguistic Alignment and the Sovereign Path",
    meta_en: "Ethical Linguistic Alignment and the Sovereign Path",
    lexicon_modern_notes: "আত্ব-ত্বায়্যিবি মিনাল ক্বাওল (ٱلطَّيِّبِ مِنَ ٱلْقَوْلِ - সর্বোত্তম, পবিত্র ও গঠনমূলক বক্তব্য)। সিরাত্বিল হামীদ (صِرَٰطِ ٱلْحَمِيدِ - প্রশংসিত সত্তার পথ)।"
  },
  26: {
    modern_translation_bn: "আর স্মরণ করো, যখন আমি ইব্রাহিমকে এই ঐতিহাসিক গৃহের (কাবা শরীফের) ভৌগোলিক ও স্থাপত্য ভিত্তি চিহ্নিত করে দিয়েছিলাম (وَإِذْ بَوَّأْنَا لِإِبْرَٰهِيمَ مَكَانَ ٱلْبَيْتِ)—এই নির্দেশ দিয়ে যে: ‘আমার সাথে কোনো কিছুকে শরিক করবে না (أَن لَّا تُشْرِكْ بِى شَيْـًۭٔا), এবং আমার এই পবিত্র কেন্দ্রকে পরিশুদ্ধ রাখবে তাওয়াফকারী পরিভ্রমণকারীদের জন্য (وَطَهِّرْ بَيْتِىَ لِلطَّآئِفِينَ), সালাতে স্থিতিশীল দণ্ডায়মানদের জন্য (وَٱلْقَآئِمِينَ), এবং অবনত বিনম্র রুকু ও আত্মনিবেদিত সিজদাকারীদের জন্য (وَٱلرُّكَّعِ ٱلسُّجُودِ)!’",
    modern_translation_en: "And remember when We surveyed and established for Abraham the precise topographical coordinates of the House (the Ka'bah) (وَإِذْ بَوَّأْنَا لِإِبْرَٰهِيمَ مَكَانَ ٱلْبَيْتِ), commanding: 'Never associate any partner with Me (أَن لَّا تُشْرِكْ بِى شَيْـًۭٔا), and thoroughly sanctify My House for those who circumambulate in orbital procession (وَطَهِّرْ بَيْتِىَ لِلطَّآئِفِينَ), those who stand upright in prayer (وَٱلْقَآئِمِينَ), and those who bow in reverence and prostrate in absolute submission (وَٱلرُّكَّعِ ٱلسُّجُودِ)!''",
    core_meaning_bn: "কাবার ভৌগোলিক ভিত্তি স্থাপন এবং সকল অপবিত্রতা ও শিরকমুক্ত রেখে সালাত ও তাওয়াফের স্থান হিসেবে বিশুদ্ধ রাখার বিধান।",
    core_meaning_en: "Topographical demarcation and architectural sanctification: designating the exact geodetic axis for monotheistic convergence (Bawwa'na), dedicating it exclusively to orbital circumambulation (Tawaaf) and prayer.",
    meta_bn: "Geodetic Demarcation and Monotheistic Axis Sanctification",
    meta_en: "Geodetic Demarcation and Monotheistic Axis Sanctification",
    lexicon_modern_notes: "বাওওয়া'না (بَوَّأْنَا - আমরা চিহ্নিত ও প্রস্তুত করে দিলাম)। লিৎ-ত্বায়িফীন (لِلطَّآئِفِينَ - প্রদক্ষিণকারী ও তাওয়াফকারীদের জন্য)। আর-রুক্কা'ইস সুজূদ (وَٱلرُّكَّعِ ٱلسُّجُودِ - রুকূ ও সিজদাকারীদের জন্য)।"
  },
  27: {
    modern_translation_bn: "আর সমগ্র মানবজাতির মাঝে হজের সার্বজনীন ঐতিহাসিক ঘোষণা দাও (وَأَذِّن فِى ٱلنَّاسِ بِٱلْحَجِّ); তারা তোমার আহ্বানে ছুটে আসবে পদব্রজে এবং দূরদূরান্ত থেকে পথক্লান্ত হয়ে আসা প্রতিটি শীর্ণকায় দ্রুতগামী আরোহণের পিঠে চড়ে—সকল সুদূরপ্রসারী গিরিপথ ও উপত্যকা অতিক্রম করে (يَأْتُوكَ رِجَالًۭا وَعَلَىٰ كُلِّ ضَامِرٍۢ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍۢ)!",
    modern_translation_en: "And proclaim among all mankind the universal pilgrimage of Hajj (وَأَذِّن فِى ٱلنَّاسِ بِٱلْحَجِّ); they will converge unto you on foot and mounted upon every lean, endurance-conditioned transport, traversing from every distant, deep mountain pass and canyon (يَأْتُوكَ رِجَالًۭا وَعَلَىٰ كُلِّ ضَامِرٍۢ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍۢ)!",
    core_meaning_bn: "হজের বিশ্বজনীন ঘোষণা: পদব্রজে ও দূরদূরান্তের গিরিপথ বেয়ে ক্লান্ত উটে চড়ে লক্ষ লক্ষ মানুষের আগমন।",
    core_meaning_en: "Global topological convergence: an epochal summons mobilizing human mobility across continents, navigating deep terrestrial corridors (Fajjin 'Ameeq) on foot and resilient mounts.",
    meta_bn: "Global Mobility Convergence and Topographical Corridors",
    meta_en: "Global Mobility Convergence and Topographical Corridors",
    lexicon_modern_notes: "রিজালা (رِجَالًۭا - পায়ে হেঁটে)। দ্বামির (ضَامِرٍۢ - দীর্ঘ পথচলায় শীর্ণকায় কিন্তু শক্তিশালী উট/বাহন)। ফাজ্জিন ‘আমীক্ব (فَجٍّ عَمِيقٍۢ - গভীর গিরিপথ, দূরবর্তী ভূখণ্ড)।"
  },
  29: {
    modern_translation_bn: "অতঃপর তারা যেন তাদের শারীরিক অপরিচ্ছন্নতা দূর করে আত্মিক ও দৈহিক পরিচ্ছন্নতা সম্পাদন করে (ثُمَّ لْيَقْضُوا۟ تَفَثَهُمْ), তাদের কৃত মানত ও অঙ্গীকারসমূহ পূর্ণ করে (وَلْيُوفُوا۟ نُذُورَهُمْ), এবং এই সুপ্রাচীন ও স্বাধীন মুক্ত ঘরের (কাবা) চতুর্দিকে আবেগাপ্লুত তাওয়াফ সম্পন্ন করে (وَلْيَطَّوَّفُوا۟ بِٱلْبَيْتِ ٱلْعَتِيقِ)!",
    modern_translation_en: "Then let them conclude their rites of bodily grooming and cleansing (ثُمَّ لْيَقْضُوا۟ تَفَثَهُمْ), fulfill their covenants and vows with exactness (وَلْيُوفُوا۟ نُذُورَهُمْ), and circumambulate in harmonic procession around the Ancient Emancipated House (the Ka'bah) (وَلْيَطَّوَّفُوا۟ بِٱلْبَيْتِ ٱلْعَتِيقِ)!",
    core_meaning_bn: "হজের পর দৈহিক পরিচ্ছন্নতা, মানত পূর্ণ করা এবং প্রাচীন কাবা ঘরের তাওয়াফের ধর্মীয় আচার।",
    core_meaning_en: "Physical purification, covenantal fulfillment, and circumambulatory orbit: culminating pilgrimage via hygienic renewal and orbital rotation around the primordial emancipated sanctuary (Al-Bayt al-'Ateeq).",
    meta_bn: "Hygienic Renewal and Primordial Sanctuary Orbit",
    meta_en: "Hygienic Renewal and Primordial Sanctuary Orbit",
    lexicon_modern_notes: "তাফাছাহুম (تَفَثَهُمْ - তাদের দৈহিক ময়লা ও অপরিচ্ছন্নতা দূরীকরণ)। আল-বাইতিল ‘আতীক্ব (ٱلْبَيْتِ ٱلْعَتِيقِ - প্রাচীনতম স্বাধীন ও মর্যাদাপূর্ণ গৃহ)।"
  },
  33: {
    modern_translation_bn: "এই কোরবানির গৃহপালিত পশুগুলোর মধ্যে তোমাদের জন্য রয়েছে বহুমুখী সামাজিক ও অর্থনৈতিক কল্যাণ একটি নির্ধারিত মেয়াদ পর্যন্ত (لَكُمْ فِيهَا مَنَٰفِعُ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى); অতঃপর সেগুলোর চূড়ান্ত গন্তব্য ও উৎসর্গস্থল হলো সেই সুপ্রাচীন পবিত্র গৃহের সান্নিধ্যে (ثُمَّ مَحِلُّهَآ إِلَى ٱلْبَيْتِ ٱلْعَتِيقِ)!",
    modern_translation_en: "Within these livestock are multi-dimensional biological and economic utilities for you until a predetermined deadline (لَكُمْ فِيهَا مَنَٰفِعُ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى); then their ultimate destination and ceremonial sacrifice converges at the Ancient Sanctuary (ثُمَّ مَحِلُّهَآ إِلَى ٱلْبَيْتِ ٱلْعَتِيقِ)!",
    core_meaning_bn: "কোরবানির পশু থেকে একটি নির্দিষ্ট সময় পর্যন্ত প্রাপ্ত সুবিধা এবং কাবার কাছে চূড়ান্ত উৎসর্গস্থল।",
    core_meaning_en: "Agro-pastoral utility and ritual culmination: regulated socio-economic benefit from sacrificial livestock (Manafi') before sacred convergence at the primordial House.",
    meta_bn: "Agro-Pastoral Utility and Sacrificial Culmination",
    meta_en: "Agro-Pastoral Utility and Sacrificial Culmination",
    lexicon_modern_notes: "মানাফি‘উ (مَنَٰفِعُ - বহুবিধ উপকার, দুধ, পরিবহন ও সুবিধা)। মাহিল্লুহা (مَحِلُّهَآ - তাদের কোরবানির নির্ধারিত চূড়ান্ত স্থান)।"
  },
  42: {
    modern_translation_bn: "আর তারা যদি তোমাকে মিথ্যাবাদী বলে অস্বীকার করে, তবে জেনে রাখো—তাদের পূর্বে নূহের জাতি, ‘আদ সম্প্রদায় এবং সামূদ জাতিও এভাবেই তাদের রাসুলদের অস্বীকার করেছিল (وَإِن يُكَذِّبُوكَ فَقَدْ كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍۢ وَعَادٌۭ وَثَمُودُ)!",
    modern_translation_en: "And if they accuse you of fabrication, take comfort that before them the civilization of Noah, 'Ad, and Thamud similarly rejected their messengers (وَإِن يُكَذِّبُوكَ فَقَدْ كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍۢ وَعَادٌۭ وَثَمُودُ)!",
    core_meaning_bn: "রাসুল (সা)-কে সান্ত্বনা: নূহ, আদ ও সামুদের মতো প্রাচীন ধ্বংসপ্রাপ্ত জাতিও একইভাবে সত্য অস্বীকার করেছিল।",
    core_meaning_en: "Historical sociology of rejection: the denial experienced by the Prophet reflects an invariant behavioral pattern demonstrated by ancient collapsed empires.",
    meta_bn: "Historical Sociology of Systematic Rejection",
    meta_en: "Historical Sociology of Systematic Rejection",
    lexicon_modern_notes: "কাযযাবাত কাবলাহুম (كَذَّبَتْ قَبْلَهُمْ - তাদের পূর্বেও মিথ্যারোপ করেছিল)।"
  },
  43: {
    modern_translation_bn: "এবং ইব্রাহিমের সম্প্রদায় ও লুতের সম্প্রদায়ও একই ধরনের অবাধ্যতা করেছিল (وَقَوْمُ إِبْرَٰهِيمَ وَقَوْمُ لُوطٍۢ)!",
    modern_translation_en: "And likewise the civilization of Abraham and the population of Lot (وَقَوْمُ إِبْرَٰهِيمَ وَقَوْمُ لُوطٍۢ)!",
    core_meaning_bn: "ইব্রাহিম ও লুত (আ)-এর কওমের অস্বীকৃতির ঐতিহাসিক ধারাবাহিকতা।",
    core_meaning_en: "Continuity of civilizational resistance: citing the people of Abraham and Lot as further case studies in dogmatic intransigence.",
    meta_bn: "Civilizational Case Studies of Dogmatic Denial",
    meta_en: "Civilizational Case Studies of Dogmatic Denial",
    lexicon_modern_notes: "কাওমু ইব্রাহীম ওয়া কাওমু লূত (وَقَوْمُ إِبْرَٰهِيمَ وَقَوْمُ لُوطٍۢ - ইব্রাহিম ও লুতের সম্প্রদায়সমূহ)।"
  },
  44: {
    modern_translation_bn: "এবং মাদইয়ানবাসীরাও অস্বীকার করেছিল, আর মূসাকেও একইভাবে মিথ্যাবাদী গণ্য করা হয়েছিল (وَأَصْحَٰبُ مَدْيَنَ وَكُذِّبَ مُوسَىٰ); ফলে আমি সত্যপ্রত্যাখ্যানকারীদের কিছুকাল অবকাশ ও সুযোগ দিয়েছিলাম, অতঃপর তাদের কঠোরভাবে পাকড়াও করলাম (فَأَمْلَيْتُ لِلْكَٰفِرِينَ ثُمَّ أَخَذْتُهُمْ); সুতরাং প্রত্যক্ষ করো—আমার প্রতিরোধ ও শাস্তিমূলক রদবদল কত তীব্র ও ধ্বংসাত্মক ছিল (فَكَيْفَ كَانَ نَكِيرِ)!",
    modern_translation_en: "And the inhabitants of Madyan; and Moses was likewise dismissed as an impostor (وَأَصْحَٰبُ مَدْيَنَ وَكُذِّبَ مُوسَىٰ); so I granted temporal moratorium unto the deniers, then I seized them catastrophically (فَأَمْلَيْتُ لِلْكَٰفِرِينَ ثُمَّ أَخَذْتُهُمْ); observe then how devastating was My decisive retribution (فَكَيْفَ كَانَ نَكِيرِ)!",
    core_meaning_bn: "মাদইয়ানবাসী ও ফেরাউনের অস্বীকারের পর সাময়িক অবকাশ এবং পরিশেষে অবধারিত ধ্বংস।",
    core_meaning_en: "Temporal moratorium followed by terminal seizure: divine grace allows a testing window before executing irreversible civilizational retribution (Nakeer).",
    meta_bn: "Temporal Moratorium and Decisive Retribution",
    meta_en: "Temporal Moratorium and Decisive Retribution",
    lexicon_modern_notes: "ফা-আমলাইতু লিল কাফিরীন (فَأَمْلَيْتُ لِلْكَٰفِرِينَ - অবিশ্বাসীদিগকে অবকাশ ও ঢিল দিলাম)। কাইফা কানা নাকীর (فَكَيْفَ كَانَ نَكِيرِ - কেমন ছিল আমার শাস্তি ও রদবদল)।"
  },
  45: {
    modern_translation_bn: "আর কত মানববসতিকে আমি ধ্বংস করে দিয়েছি যখন তারা ছিল চরম অবিচারকারী ও দুর্নীতিগ্রস্ত (فَكَأَيِّن مِّن قَرْيَةٍ أَهْلَكْنَٰهَا وَهِىَ ظَالِمَةٌۭ); ফলে সেগুলো তাদের ছাদসহ সম্পূর্ণ বিধ্বস্ত হয়ে মাটিতে মিশে গেছে (فَهِىَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا), আর কত সুপেয় পানির কূপ আজ পরিত্যক্ত হয়ে আছে (وَبِئْرٍۢ مُّعَطَّلَةٍۢ) এবং কত সুউচ্চ মজবুত অট্টালিকা আজ শূন্য জনমানবহীন পড়ে রয়েছে (وَقَصْرٍۢ مَّشِيدٍ)!",
    modern_translation_en: "And how many an urban civilization have We obliterated while it was steeped in systemic injustice (فَكَأَيِّن مِّن قَرْيَةٍ أَهْلَكْنَٰهَا وَهِىَ ظَالِمَةٌۭ); so it lies collapsed in utter ruin upon its fallen roofs (فَهِىَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا), with how many functional wells abandoned and desolate (وَبِئْرٍۢ مُّعَطَّلَةٍۢ), and how many fortified, soaring palaces deserted (وَقَصْرٍۢ مَّشِيدٍ)!",
    core_meaning_bn: "ধ্বংসপ্রাপ্ত প্রাচীন সভ্যতার চিত্র: বিধ্বস্ত ছাদ, পরিত্যক্ত কূপ ও ধ্বংসস্তূপে পরিণত সুরম্য প্রাসাদ।",
    core_meaning_en: "Archaeological architectural entropy: structural collapse where fortified palaces (Qasrin Masheed) and critical hydration systems (Bi'rin Mu'attalah) lie abandoned.",
    meta_bn: "Architectural Entropy and Abandoned Hydration Systems",
    meta_en: "Architectural Entropy and Abandoned Hydration Systems",
    lexicon_modern_notes: "খাবিয়াতুন ‘আলা ‘উরূশিহা (خَاوِيَةٌ عَلَىٰ عُرُوشِهَا - ছাদের ওপর উল্টে পড়া ধ্বংসস্তূপ)। বি'রিম মু'আত্বত্বালাহ (وَبِئْرٍۢ مُّعَطَّلَةٍۢ - পরিত্যক্ত ও অকেজো কূপ)। ক্বাসরিম মাশীদ (وَقَصْرٍۢ مَّشِيدٍ - সুউচ্চ প্লাস্টারযুক্ত সুরক্ষিত প্রাসাদ)।"
  },
  46: {
    modern_translation_bn: "তারা কি পৃথিবীতে বৈজ্ঞানিক ও ঐতিহাসিক অনুসন্ধান চালিয়ে পরিভ্রমণ করেনি—যাতে তাদের এমন বোধসম্পন্ন অন্তঃকরণ লাভ হতো যা দিয়ে তারা গভীরভাবে অনুধাবন করতে পারত (فَتَكُونَ لَهُمْ قُلُوبٌۭ يَعْقِلُونَ بِهَا), অথবা এমন কান হতো যা দিয়ে সত্য বার্তা শুনতে পেত (أَوْ ءَاذَانٌۭ يَسْمَعُونَ بِهَا)? প্রকৃত সত্য এই যে, তাদের বাহ্যিক চোখ তো অন্ধ নয় (فَإِنَّهَا لَا تَعْمَى ٱلْأَبْصَٰرُ), বরং অন্ধ হয়ে গেছে বক্ষপিঞ্জরে থাকা তাদের মনন ও অন্তর্দৃষ্টির মূল কেন্দ্র (وَلَٰكِن تَعْمَى ٱلْقُلُوبُ ٱلَّتِى فِى ٱلصُّدُورِ)!",
    modern_translation_en: "Have they not systematically traversed through the terrestrial earth so that they might develop analytical cognitive hearts with which to reason (فَتَكُونَ لَهُمْ قُلُوبٌۭ يَعْقِلُونَ بِهَا) or perceptive ears with which to comprehend auditory truth (أَوْ ءَاذَانٌۭ يَسْمَعُونَ بِهَا)? For indeed, it is not the biological eyes that lose optical vision (فَإِنَّهَا لَا تَعْمَى ٱلْأَبْصَٰرُ); rather, it is the analytical cognitive faculties lodged within the chests that become blind to reality (وَلَٰكِن تَعْمَى ٱلْقُلُوبُ ٱلَّتِى فِى ٱلصُّدُورِ)!",
    core_meaning_bn: "জ্ঞানভিত্তিক বিশ্ব পরিভ্রমণ এবং চোখ নয় বরং অন্তরের বোধশক্তি ও গভীর প্রজ্ঞার অন্ধত্বই প্রকৃত অন্ধত্ব।",
    core_meaning_en: "Neuro-epistemological blindness vs. ocular vision: physical sight functions normally, while the core analytical processor in the chest (Qalb) suffers profound cognitive and moral blindness.",
    meta_bn: "Neuro-Epistemological Blindness and Cognitive Heart Processing",
    meta_en: "Neuro-Epistemological Blindness and Cognitive Heart Processing",
    lexicon_modern_notes: "কুলূবুন ইয়া‘ক্বিলূনা বিহা (قُلُوبٌۭ يَعْقِلُونَ بِهَا - এমন অন্তঃকরণ যা দিয়ে তারা চিন্তা ও যুক্তির বিশ্লেষণ করতে পারে)। লা তা‘মাল আবসার (لَا تَعْمَى ٱلْأَبْصَٰرُ - বাহ্যিক দৃষ্টিশক্তি অন্ধ হয় না)।"
  },
  48: {
    modern_translation_bn: "আর কত জনপদকে আমি দীর্ঘ সময় ছাড় ও অবকাশ দিয়েছিলাম যখন তারা ছিল চরম অত্যাচারী (وَكَأَيِّن مِّن قَرْيَةٍ أَمْلَيْتُ لَهَا وَهِىَ ظَالِمَةٌۭ); অতঃপর আমি তাদের অতর্কিত পাকড়াও করলাম (ثُمَّ أَخَذْتُهَا), আর আমারই দিকে তো সকল কিছুর চূড়ান্ত প্রত্যাবর্তন (وَإِلَىَّ ٱلْمَصِيرُ)!",
    modern_translation_en: "And how many an oppressive civilization did I grant extended moratorium while it persisted in systemic tyranny (وَكَأَيِّن مِّن قَرْيَةٍ أَمْلَيْتُ لَهَا وَهِىَ ظَالِمَةٌۭ); then I seized it irreversibly (ثُمَّ أَخَذْتُهَا), and ultimately unto Me is the absolute destination of all existence (وَإِلَىَّ ٱلْمَصِيرُ)!",
    core_meaning_bn: "জালেমদের জন্য অবকাশদান এবং পরিশেষে আল্লাহর কাছে তাদের চূড়ান্ত জবাবদিহির মুখোমুখি হওয়া।",
    core_meaning_en: "Extended grace period followed by terminal accounting: civilizational hubris mistakes divine forbearance for impunity before inescapable convergence.",
    meta_bn: "Forbearance Moratorium and Inescapable Convergence",
    meta_en: "Forbearance Moratorium and Inescapable Convergence",
    lexicon_modern_notes: "আমলাইতু লাহা (أَمْلَيْتُ لَهَا - তাকে সময় দিয়েছিলাম)। ইলাইয়াল মাসীর (وَإِلَىَّ ٱلْمَصِيرُ - আমারই দিকে চূড়ান্ত প্রত্যাবর্তন)।"
  },
  49: {
    modern_translation_bn: "তুমি ঘোষণা করো: ‘হে মানবজাতি! নিশ্চয়ই আমি তোমাদের জন্য এক সুস্পষ্ট, প্রাঞ্জল ও বিজ্ঞানভিত্তিক সতর্ককারী মাত্র (إِنَّمَآ أَنَا۠ لَكُمْ نَذِيرٌۭ مُّبِينٌۭ)!’",
    modern_translation_en: "Proclaim: 'O mankind! I am sent unto you merely as an unequivocal, lucid, and empirical warner (إِنَّمَآ أَنَا۠ لَكُمْ نَذِيرٌۭ مُّبِينٌۭ)!''",
    core_meaning_bn: "রাসুল (সা)-এর সুস্পষ্ট সতর্ককারীর দায়িত্ব এবং তাঁর প্রাঞ্জল বার্তার গুরুত্ব।",
    core_meaning_en: "Lucid empirical warning: the prophetic role is defined as unambiguous signaling (Nadhirun Mubeen) rather than coercive enforcement.",
    meta_bn: "Lucid Empirical Warning and Non-Coercive Agency",
    meta_en: "Lucid Empirical Warning and Non-Coercive Agency",
    lexicon_modern_notes: "নাযীরুম মুবীন (نَذِيرٌۭ مُّبِينٌۭ - সুস্পষ্ট, দ্বিধাহীন সতর্ককারী)।"
  },
  50: {
    modern_translation_bn: "কাজেই যারা দৃঢ় প্রত্যয় নিয়ে ঈমান আনে এবং সমাজ সংস্কারক সৎকাজ সম্পাদন করে (فَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ), তাদের জন্য সংরক্ষিত রয়েছে পরম আত্মিক মার্জনা এবং এক মর্যাদাপূর্ণ মহিমান্বিত জীবিকা ও প্রাচুর্য (لَهُم مَّغْفِرَةٌۭ وَرِزْقٌۭ كَرِيمٌۭ)!",
    modern_translation_en: "Therefore, those who maintain conscious conviction and execute constructive righteous deeds (فَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ), for them awaits systemic forgiveness and an honorable, abundant provision (لَهُم مَّغْفِرَةٌۭ وَرِزْقٌۭ كَرِيمٌۭ)!",
    core_meaning_bn: "সৎকর্মশীল মুমিনদের জন্য পাপমোচনের ক্ষমা এবং সম্মানজনক অনন্ত প্রাচুর্যময় জীবিকা।",
    core_meaning_en: "Algorithmic reward for constructive integrity: conscious believers obtain systemic restorative clearance (Maghfirah) and noble eternal sustenance (Rizqun Kareem).",
    meta_bn: "Restorative Clearance and Noble Sustenance",
    meta_en: "Restorative Clearance and Noble Sustenance",
    lexicon_modern_notes: "মাগফিরাহ (مَّغْفِرَةٌۭ - সুরক্ষা, ক্ষমা, ত্রুটির সংশোধন)। রিযকুন কারীম (وَرِزْقٌۭ كَرِيمٌۭ - সম্মানজনক ও অফুরন্ত জীবিকা)।"
  },
  53: {
    modern_translation_bn: "যাতে শয়তান যে সংশয় ও বিভ্রান্তি নিক্ষেপ করে, সেটিকে আল্লাহ এক কঠিন নিবিড় মনস্তাত্ত্বিক পরীক্ষায় রূপান্তর করেন তাদের জন্য যাদের অন্তরে রয়েছে কপটতার ব্যাধি এবং যাদের হৃদয় পাথরের মতো অনমনীয় ও শক্ত (لِّيَجْعَلَ مَا يُلْقِى ٱلشَّيْطَٰنُ فِتْنَةًۭ لِّلَّذِينَ فِى قُلُوبِهِم مَّرَضٌۭ وَٱلْقَاسِيَةِ قُلُوبُهُمْ); আর নিশ্চয়ই অবিচারকারী সীমালঙ্ঘনকারীরা চরম দূরবর্তী বিরোধ ও বিভ্রান্তিতে নিমজ্জিত (وَإِنَّ ٱلظَّٰلِمِينَ لَفِى شِقَاقٍۭ بَعِيدٍۢ)!",
    modern_translation_en: "So that He may render whatever whisper the deceptive force injects into a diagnostic trial for those afflicted with sickness in their hearts and those whose cognitive cores are petrified into rigidity (لِّيَجْعَلَ مَا يُلْقِى ٱلشَّيْطَٰنُ فِتْنَةًۭ لِّلَّذِينَ فِى قُلُوبِهِم مَّرَضٌۭ وَٱلْقَاسِيَةِ قُلُوبُهُمْ); and verily, the unjust transgressors persist in irreconcilable, entrenched schism (وَإِنَّ ٱلظَّٰلِمِينَ لَفِى شِقَاقٍۭ بَعِيدٍۢ)!",
    core_meaning_bn: "কুপ্রবৃত্তির সংশয়কে ব্যাধিগ্রস্ত ও কঠিন হৃদয়ের জন্য পরীক্ষা বানানো এবং জালেমদের চরম বিচ্যুতি।",
    core_meaning_en: "Diagnostic sieve of psychopathology: deceptive subversions act as a cognitive filter exposing inner psychological corruption and calcified hearts (Al-Qasiyati Qulubuhum).",
    meta_bn: "Diagnostic Sieve of Cognitive Pathologies",
    meta_en: "Diagnostic Sieve of Cognitive Pathologies",
    lexicon_modern_notes: "ফী কুলূবিহিম মারাদ্ (فِى قُلُوبِهِم مَّرَضٌۭ - তাদের অন্তরে কপটতা ও ব্যাধি রয়েছে)। আল-ক্বাসিয়াতি কুলূবুহুম (وَٱلْقَاسِيَةِ قُلُوبُهُمْ - যাদের হৃদয় কঠিন ও সংবেদনহীন)। শিক্বাক্বিন বা‘ঈদ (شِقَاقٍۭ بَعِيدٍۢ - সুদূরপ্রসারী চরম মতবিরোধ)।"
  },
  57: {
    modern_translation_bn: "আর যারা সত্যকে অস্বীকার করে এবং আমার সুস্পষ্ট মহাজাগতিক নিদর্শনসমূহকে মিথ্যা সাব্যস্ত করে (وَٱلَّذِينَ كَفَرُوا۟ وَكَذَّبُوا۟ بِـَٔايَٰتِنَا), তাদের জন্য নির্ধারিত রয়েছে চরম লাঞ্ছনাকর ও মর্যাদাহানিকর শাস্তি (فَأُو۟لَٰٓئِكَ لَهُمْ عَذَابٌۭ مُّهِينٌۭ)!",
    modern_translation_en: "And as for those who rejected objective reality and deliberately denied Our signs (وَٱلَّذِينَ كَفَرُوا۟ وَكَذَّبُوا۟ بِـَٔايَٰتِنَا), for them is prepared an intensely humiliating and degrading retribution (فَأُو۟لَٰٓئِكَ لَهُمْ عَذَابٌۭ مُّهِينٌۭ)!",
    core_meaning_bn: "সত্য অস্বীকারকারী অহংকারীদের জন্য নির্ধারিত চরম লাঞ্ছনাকর শাস্তির বিধান।",
    core_meaning_en: "Status degradation retribution: deniers of cosmological signs suffer an intensely humiliating punishment (Muheen) designed to shatter artificial pride.",
    meta_bn: "Status Degradation and Humiliating Punishment",
    meta_en: "Status Degradation and Humiliating Punishment",
    lexicon_modern_notes: "‘আযাবুম মুহীন (عَذَابٌۭ مُّهِينٌۭ - লাঞ্ছনাকর, অবমাননাকর শাস্তি)।"
  },
  66: {
    modern_translation_bn: "আর তিনিই সেই পরম সত্তা যিনি তোমাদের প্রথমবার প্রাণস্পন্দন ও জীবন দান করেছেন (وَهُوَ ٱلَّذِىٓ أَحْيَاكُمْ), অতঃপর তিনিই তোমাদের জৈবিক মৃত্যু ঘটাবেন (ثُمَّ يُمِيتُكُمْ), অতঃপর পুনরুত্থানের দিনে তিনিই তোমাদের পুনরুজ্জীবিত করবেন (ثُمَّ يُحْيِيكُمْ); নিশ্চয়ই মানুষ বড়ই অকৃতজ্ঞ ও আত্মবিস্মৃত (إِنَّ ٱلإِنسَٰنَ لَكَفُورٌۭ)!",
    modern_translation_en: "And it is He who originally endowed you with life and biological consciousness (وَهُوَ ٱلَّذِىٓ أَحْيَاكُمْ), then He brings about your biological cessation (ثُمَّ يُمِيتُكُمْ), then He will resurrect you into living reality (ثُمَّ يُحْيِيكُمْ); truly, mankind is persistently ungrateful (إِنَّ ٱلإِنسَٰنَ لَكَفُورٌۭ)!",
    core_meaning_bn: "জীবনের সূচনা, মৃত্যু এবং পুনরুজ্জীবনের চক্রাকার অলঙ্ঘনীয় নিয়ম এবং মানুষের অকৃতজ্ঞতা।",
    core_meaning_en: "Tripartite lifecycle thermodynamics: biological origination, terminal cellular entropy, and re-activation of consciousness highlight human moral ungratefulness.",
    meta_bn: "Tripartite Lifecycle Thermodynamics and Human Ingratitude",
    meta_en: "Tripartite Lifecycle Thermodynamics and Human Ingratitude",
    lexicon_modern_notes: "আহ্ইয়াকুম ছুম্মা ইউমীতুকুম ছুম্মা ইউহইয়ীকুম (أَحْيَاكُمْ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ - জীবন দিলেন, অতঃপর মৃত্যু ঘটাবেন, অতঃপর পুনরায় জীবিত করবেন)। কাফূর (كَفُورٌۭ - পরম অকৃতজ্ঞ)।"
  },
  67: {
    modern_translation_bn: "আমি প্রতিটি উম্মাহ ও মানবসম্প্রদায়ের জন্য একটি সুনির্দিষ্ট আচার ও জীবনপদ্ধতি নির্ধারণ করে দিয়েছিলাম যা তারা অনুসরণ করত (لِّكُلِّ أُمَّةٍۢ جَعَلْنَا مَنسَكًا هُمْ نَاسِكُوهُ); অতএব তারা যেন এই সার্বভৌম আদর্শের বিষয়ে তোমার সাথে বৃথা বিতর্কে না জড়ায় (فَلَا يُنَٰزِعُنَّكَ فِى ٱلْأَمْرِ); আর তুমি মানুষকে তোমার প্রতিপালকের মহিমান্বিত পথের দিকে আহ্বান করো—নিশ্চয়ই তুমি এক সরল, ভারসাম্যপূর্ণ ও প্রতিষ্ঠিত পথের ওপর অধিষ্ঠিত (إِنَّكَ لَعَلَىٰ هُدًۭى مُّسْتَقِيمٍۢ)!",
    modern_translation_en: "For every historical community We established specific ritual modalities and pathways which they observed (لِّكُلِّ أُمَّةٍۢ جَعَلْنَا مَنسَكًا هُمْ نَاسِكُوهُ); so let them not contend with you concerning this fundamental dispensation (فَلَا يُنَٰزِعُنَّكَ فِى ٱلْأَمْرِ); and summon humanity unto your Sustaining Lord—truly, you are anchored upon a straight, rectified guidance (إِنَّكَ لَعَلَىٰ هُدًۭى مُّسْتَقِيمٍۢ)!",
    core_meaning_bn: "বিভিন্ন যুগের ধর্মানুষ্ঠানের রূপরেখা এবং রাসুল (সা)-এর সরল ও ভারসাম্যপূর্ণ পথের ওপর দৃঢ় অবস্থান।",
    core_meaning_en: "Evolution of liturgical dispensations (Mansak): rites adapt through human epochs, while the Prophet remains anchored upon the invariant rectified trajectory.",
    meta_bn: "Evolution of Liturgical Modalities and Rectified Trajectory",
    meta_en: "Evolution of Liturgical Modalities and Rectified Trajectory",
    lexicon_modern_notes: "মানসাকান হুম নাসিকূহু (مَنسَكًا هُمْ نَاسِكُوهُ - ধর্মাচার বা ইবাদতের পদ্ধতি যা তারা পালন করে)। হুদান মুসতাক্বীম (هُدًۭى مُّسْتَقِيمٍۢ - সরল, সুষম ও অবিচল হেদায়াত)।"
  },
  77: {
    modern_translation_bn: "হে সচেতন মুমিনগণ! তোমরা রুকু ও বিনম্রতায় অবনত হও (ٱرْكَعُوا۟), স্রষ্টার উদ্দেশ্যে সিজদায় লুটিয়ে পড়ে পরম আত্মসমর্পণ করো (وَٱسْجُدُوا۟), এবং তোমাদের একমাত্র প্রতিপালকের নিবেদিত আনুগত্য ও এবাদত করো (وَٱعْبُدُوا۟ رَبَّكُمْ), এবং গঠনমূলক কল্যাণকর সমাজসেবা সম্পাদন করো (وَٱفْعَلُوا۟ ٱلْخَيْرَ)—যাতে তোমরা চূড়ান্ত সর্বাত্মক সাফল্য ও বিকাশ লাভ করতে পারো (لَعَلَّكُمْ تُفْلِحُونَ)!",
    modern_translation_en: "O you who possess conscious faith! Bow down in deep humility (ٱرْكَعُوا۟), prostrate in absolute systemic surrender (وَٱسْجُدُوا۟), worship and serve your Sustaining Lord (وَٱعْبُدُوا۟ رَبَّكُمْ), and execute constructive goodness and social equity (وَٱفْعَلُوا۟ ٱلْخَيْرَ)—so that you may achieve comprehensive ultimate flourishing and success (لَعَلَّكُمْ تُفْلِحُونَ)!",
    core_meaning_bn: "রুকু, সিজদা, আল্লাহর সার্বিক এবাদত এবং কল্যাণকর কাজের মাধ্যমে চূড়ান্ত সফলতা অর্জনের আহবান।",
    core_meaning_en: "Holistic bio-spiritual integration: physical posture realignment (bowing and prostration), exclusive monotheistic worship, and social altruism (If'alu al-Khayr) catalyzing systemic flourishing (Tuflihoon).",
    meta_bn: "Holistic Bio-Spiritual Integration and Altruistic Flourishing",
    meta_en: "Holistic Bio-Spiritual Integration and Altruistic Flourishing",
    lexicon_modern_notes: "ইরকা‘ঊ ওয়াসজুদূ (ٱرْكَعُوا۟ وَٱسْجُدُوا۟ - রুকূ করো ও সিজদা করো)। ইফ‘আলুল খাইর (وَٱفْعَلُوا۟ ٱلْخَيْرَ - কল্যাণকর কাজ সম্পাদন করো)। তুফলিহূন (تُفْلِحُونَ - চূড়ান্ত সাফল্য ও সার্বিক কল্যাণ লাভ করবে)।"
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
    ayah.metadata = ayah.metadata || {};
    ayah.metadata.consistency_4_82 = true;
    count++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surahData, null, 2), 'utf8');
console.log(`✅ Successfully updated ${count} ayahs in Surah 22 (All).`);

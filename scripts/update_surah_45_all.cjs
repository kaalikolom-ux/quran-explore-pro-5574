const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/45.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (হ়ামীম - Ḥā-Mīm)—পরম মহিমান্বিত ও বিজ্ঞানময় বিধাতার অনন্য ঐশী সংকেত।",
    en: "Ha-Meem: Divine coded cipher establishing transcendent cosmic revelation.",
    core_bn: "মহাজাগতিক সাংকেতিক কোড ও ঐশী সূচনা",
    core_en: "Transcendent divine cipher initiating universal revelation",
    meta_bn: "কুরআনের সাংকেতিক বর্ণমালা মানুষের চিন্তাশক্তিকে সজাগ করে এবং ঐশী সত্যের গভীরে প্রবেশের আহ্বান জানায়।",
    meta_en: "Linguistic frequency calibration: primordial ciphers signaling invariant cosmic order.",
    lexicon: "حمٓ (Ḥā-Mīm): Primordial benchmark and divine cipher."
  },
  4: {
    bn: "আর তোমাদের নিজস্ব জৈবিক সৃষ্টিপ্রক্রিয়ায় (ওয়া ফী খালক্বিকুম - wa-fī khalqikum) এবং ভূখণ্ডজুড়ে তিনি যত প্রজাতির প্রাণীকুল ছড়িয়ে দিয়েছেন (ওয়া মা ইয়াবুছ্ছু মিন দাব্বাহ - wa-mā yabuththu min dābbah), তাতে দৃঢ় বিশ্বাসী ও চিন্তাশীল সম্প্রদায়ের জন্য বহু বৈজ্ঞানিক নিদর্শন রয়েছে (আয়াতুল লিক্বাওমিঁই ইউক্বিনূন - āyātul li-qawmiy yūqinūn)।",
    en: "And in your own biological creation, and in the diverse living organisms He systematically disperses throughout the biosphere, are empirical proofs for a people possessing deep certainty.",
    core_bn: "মানবদেহবিজ্ঞান ও জীববৈচিত্র্যের মহাজাগতিক নিদর্শন",
    core_en: "Human biology and astrobiological/ecological biodiversity as empirical proofs",
    meta_bn: "মানবদেহের জেনেটিক গঠন এবং কোটি কোটি প্রজাতির জৈবিক বৈচিত্র্য কোনো অন্ধ আকস্মিকতার ফল নয়, বরং এক পরম ডিজাইনারের নিখুঁত সৃষ্টির সাক্ষ্য।",
    meta_en: "Biological self-assembly and biodiversity: cell division, genetic variation, and species dispersion reveal profound systemic engineering.",
    lexicon: "وَفِي خَلْقِكُمْ: and in your biological creation; يَبُثُّ مِن دَابَّةٍ (yabuththu min dābbah): He disperses of living motile creatures; لِّقَوْمٍ يُوقِنُونَ: for a people of certainty."
  },
  7: {
    bn: "ধ্বংস ও চরম বিপর্যয় প্রতিটি চরম মিথ্যাবাদী ও পাপাচারী মিথ্যারচনাকারীর জন্য (ওয়াইলুল লিকুল্লি আফফাকিন আছীম - waylul li-kulli affākin athīm);",
    en: "Woe and ruin unto every habitual fabricator of falsehood and chronic, degenerate sinner;",
    core_bn: "মিথ্যার রচয়িতা ও পাপাচারীদের অনিবার্য ধ্বংস",
    core_en: "Systemic collapse awaiting habitual fabricators of misinformation and corrupt transgressors",
    meta_bn: "মিথ্যা তথ্য ও অপপ্রচার ছড়িয়ে সমাজকে কলুষিত করা চরম নৈতিক অপরাধ, যার ধ্বংসাত্মক পরিণতি অনিবার্য।",
    meta_en: "Epistemic corruption: serial fabrication of deception (Affak) destabilizes social information matrices, incurring terminal systemic rejection.",
    lexicon: "أَفَّاكٍ (affāk): habitual fabricator of lies/misinformation; أَثِيمٍ (athīm): chronic transgressor/sinner."
  },
  9: {
    bn: "আর যখন সে আমাদের নিদর্শনসমূহের কোনো কিছু জানতে পারে, তখন সে তা নিয়ে ব্যঙ্গ-বিদ্রূপ ও তাচ্ছিল্য করে (ইত্তাখাযাহা হুযুওয়া - ittakhadhahā huzuwā); এদেরই জন্য রয়েছে লাঞ্ছনাকর ও অপমানজনক শাস্তি ('আযাবুম মুহীন - 'adhābum muhīn)।",
    en: "And whenever he acquires knowledge of any of Our verses, he converts them into an object of derisive mockery; for such entities is a humiliating, degrading retribution.",
    core_bn: "ঐশী নিদর্শনের উপহাসকারী ও অবমাননাকর শাস্তি",
    core_en: "Derisive trivialization of empirical signs incurring humiliating existential degradation",
    meta_bn: "সত্যের যুক্তি খণ্ডন করতে না পেরে যারা তাকে নিয়ে উপহাস করে, তাদের মানসিক অহংকার চূর্ণ করতে অবমাননাকর শাস্তিই উপযুক্ত প্রতিফল।",
    meta_en: "Cynical evasion: responding to rigorous epistemological proofs with mockery (Huzuwa) triggers symmetric ontological humiliation.",
    lexicon: "اتَّخَذَهَا هُزُوًا (ittakhadhahā huzuwā): takes it in mockery/derision; عَذَابٌ مُّهِينٌ ('adhābum muhīn): a humiliating punishment."
  },
  11: {
    bn: "এই কুরআন হলো পরম দিকনির্দেশক আলোকবর্তিকা (হাযা হুদা - hādhā hudā); আর যারা তাদের প্রতিপালকের নিদর্শনসমূহকে অস্বীকার করে (কাফারূ বি'আয়াতি রাব্বিহিম - kafarū bi-āyāti rabbihim), তাদের জন্য রয়েছে চরম যন্ত্রণাদায়ক কঠোর শাস্তি (মিন রিজযিন আলীম - mir-rijzin alīm)।",
    en: "This revelation is authentic foundational guidance; and those who reject the systemic signs of their Sustainer shall face an excruciating retribution of agonizing torment.",
    core_bn: "কুরআনের পথপ্রদর্শন ও অস্বীকারকারীদের মর্মন্তুদ শাস্তি",
    core_en: "Foundational guidance versus the severe entropic penalty of systemic denial",
    meta_bn: "কুরআন বিভ্রান্তির অন্ধকারে এক পরম পথনির্দেশ; কিন্তু জেনেবুঝে যে এই আলো নিভিয়ে দিতে চায়, তার শেষ পরিণতি নিকষ আঁধারে নিমজ্জন।",
    meta_en: "Guiding vector (Huda): revelation establishes optimal coherence; systemic denial triggers high-amplitude chaotic friction (Rijzin Alim).",
    lexicon: "هَـٰذَا هُدًى (hādhā hudā): this is true guidance; رِجْزٍ أَلِيمٍ (rijzin alīm): agonizing, intense torment."
  },
  15: {
    bn: "যে ব্যক্তি সৎকর্ম ও গঠনমূলক কাজ করে, সে তা নিজের আত্মার কল্যাণের জন্যই করে (ফালিনাফসিহী - fa-linafsihī); আর যে মন্দ ও অন্যায়ে লিপ্ত হয়, তার কুফল তার নিজের ওপরই বর্তায় (ফা'আলাইহা - fa-'alayhā); অতঃপর তোমাদের সকলকেই তোমাদের প্রতিপালকের সমীপে ফিরিয়ে নেওয়া হবে (ছুম্মা ইলা রাব্বিকুম তুরজা'ঊন - thumma ilā rabbikum turja'ūn)।",
    en: "Whosoever executes a righteous, constructive deed does so for the benefit of his own consciousness; and whosoever commits moral corruption does so strictly to his own detriment. Ultimately, unto your Sustainer you shall all be returned.",
    core_bn: "ব্যক্তিগত কর্মফলের প্রতিফলন ও স্রষ্টার দরবারে প্রত্যাবর্তন",
    core_en: "Symmetric karmic return of moral deeds and terminal recall unto the Sustainer",
    meta_bn: "মহাবিশ্বে সৎকর্ম স্রষ্টার কোনো অভাব পূরণ করে না, বরং মানুষের নিজের আধ্যাত্মিক উন্নতি ঘটায়; তেমনি অন্যায় অন্যের চেয়ে নিজেরই বেশি ক্ষতি করে।",
    meta_en: "Conservation of moral causality: benevolent actions optimize internal states (li-nafsihi), whereas transgressive friction degrades the self ('alayha).",
    lexicon: "عَمِلَ صَالِحًا: performed a constructive/righteous deed; أَسَاءَ (asā'a): committed evil/corruption; تُرْجَعُونَ (turja'ūn): you are returned/recalled."
  },
  16: {
    bn: "আর আমরা নিশ্চয় বনি ইসরাঈলকে কিতাব, বিচারিক প্রজ্ঞা ও নবুওয়াত দান করেছিলাম (আতায়না বানী ইসরা'ঈলাল কিতাবা ওয়াল হুকমা ওয়ান নুবুওয়াহ - ātaynā banī isrā'īla l-kitāba wal-ḥukma wan-nubuwwah), এবং তাদেরকে উৎকৃষ্ট ও পবিত্র জীবিকা প্রদান করেছিলাম (ওয়া রাযাক্বনাহুম মিনাত তাইয়্যিবাত - wa-razaqnāhum mina ṭ-ṭayyibāt), আর তৎকালীন বিশ্বের মানবজাতির ওপর তাদের মর্যাদা ও অগ্রাধিকার দিয়েছিলাম (ওয়া ফাদ্দালনাহুম 'আলাল 'আলামীন - wa-faḍḍalnāhum 'ala l-'ālamīn);",
    en: "And We certainly granted the Children of Israel the codified Scripture, juridical authority, and prophethood, and provisioned them with wholesome, pristine sustenance, and elevated them above the nations of their era;",
    core_bn: "বনি ইসরাঈলকে প্রদত্ত ঐতিহাসিক নিয়ামত ও দায়িত্ব",
    core_en: "Conferral of legislative scripture, judicial wisdom, and historical elevation",
    meta_bn: "বনি ইসরাঈলকে ধর্মীয় ও বৈষয়িক সকল শ্রেষ্ঠত্ব দেওয়া হয়েছিল দায়িত্বশীল জাতি হিসেবে কাজ করার জন্য, কোনো অহংকারী জাত্যভিমানের জন্য নয়।",
    meta_en: "Civilizational endowment: providing legislative matrices (Kitab, Hukm, Nubuwwah) and bio-nutritional security (Tayyibat) establishing high moral accountability.",
    lexicon: "الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ: Scripture, governance/jurisprudence, and prophethood; الطَّيِّبَاتِ (aṭ-ṭayyibāt): wholesome, pure provisions; فَضَّلْنَاهُمْ: We elevated/favored them."
  },
  17: {
    bn: "এবং তাদেরকে দ্বীনের ব্যাপারে সুস্পষ্ট প্রমাণ ও নীতিমালা দিয়েছিলাম (আতায়নাহুম বাইয়িনাতিম মিনাল আমর - ātaynāhum bayyinātim mina l-amr); কিন্তু তাদের কাছে সুস্পষ্ট অকাট্য জ্ঞান আসার পরই কেবল তারা পারস্পরিক বিদ্বেষ ও অহংকারের কারণে মতভেদ ও বিভেদ সৃষ্টি করেছিল (মিন বা'দি মা জা-আহুমুল 'ইলমু বাগায়ান বায়নাহুম - min ba'di mā jā'ahumu l-'ilmu baghyan baynahum); নিশ্চয় আপনার প্রতিপালক পুনরুত্থান দিবসে তাদের মধ্যকার সকল মতভেদের চূড়ান্ত নিষ্পত্তি করে দেবেন (ইন্না রাব্বাকা ইয়াক্বদী বায়নাহুম ইয়াওমাল ক্বিয়ামাহ - inna rabbaka yaqḍī baynahum yawma l-qiyāmah)।",
    en: "And We conferred upon them clear, unambiguous proofs concerning the foundational faith. Yet they fractured into ideological dispute only after definitive knowledge had reached them, driven solely by mutual hostility and factional rivalry. Indeed, your Sustainer will definitively arbitrate between them on the Day of Resurrection concerning all that wherein they disputed.",
    core_bn: "স্পষ্ট জ্ঞানের পরও পারস্পরিক অহংকারে বিভক্তি ও চূড়ান্ত বিচার",
    core_en: "Sectarian schisms motivated by mutual hubris despite verifiable knowledge, awaiting divine arbitration",
    meta_bn: "জ্ঞানের অভাব থেকে নয়, বরং ক্ষমতার লড়াই ও পরশ্রীকাতরতা থেকেই সাম্প্রদায়িক বিভেদ জন্ম নেয়; কিয়ামতের দিন এর সুষ্ঠু বিচার হবে।",
    meta_en: "Epistemic betrayal: factional splintering occurs not from informational deficit, but through systemic egoism (Baghyan) corrupting shared baseline truth.",
    lexicon: "بَيِّنَاتٍ مِّنَ الْأَمْرِ: clear proofs of the decree/command; بَغْيًا بَيْنَهُمْ (baghyan baynahum): out of mutual rivalry/insolence; يَقْضِي بَيْنَهُمْ: He will arbitrate between them."
  },
  18: {
    bn: "অতঃপর আমরা আপনাকে দ্বীনের এক সুস্পষ্ট ও ভারসাম্যপূর্ণ বিধানের ওপর প্রতিষ্ঠিত করেছি (জা'আলনাকা 'আলা শারী'আতিম মিনাল আমর - ja'alnāka 'alā sharī'atim mina l-amr); অতএব আপনি এরই অনুসরণ করুন (ফাত তাবি'হা - fattabi'hā), আর যারা সত্যের জ্ঞান রাখে না তাদের মনগড়া খেয়ালখুশির অনুসরণ করবেন না (ওয়া লা তাত্তাবি' আহওয়া'আল্লাযীনা লা ইয়া'লামূন - wa-lā tattabi' ahwā'a lladhīna lā ya'lamūn)।",
    en: "Then We established you upon an ordained, luminous pathway concerning the foundational faith; therefore, adhere strictly unto it, and follow not the capricious desires of those who possess zero systemic knowledge.",
    core_bn: "ঐশী শরিয়তের অনুসরণ বনাম অজ্ঞদের খেয়ালখুশি বর্জন",
    core_en: "Adherence to revealed systemic jurisprudence (Shariah) versus uncalibrated subjective desires",
    meta_bn: "শরিয়ত হলো মানবজীবনের এক সুসংহত মহাসড়ক; প্রবৃত্তি ও কুসংস্কারের পেছনে না ছুটে এই সার্বজনীন সত্যের বিধান অনুসরণ করাই বুদ্ধিমত্তা।",
    meta_en: "Optimal legal highway (Shari'ah): navigating life upon structured, objective normative laws avoids entropic drift into irrational emotional impulses (Ahwa').",
    lexicon: "شَرِيعَةٍ (sharī'ah): prescribed way, clear legislation, luminous path; أَهْوَاءَ (ahwā'): capricious desires, subjective whims."
  },
  20: {
    bn: "এই কুরআন সমগ্র মানবজাতির জন্য অন্তর্দৃষ্টি ও জ্ঞানের আলোকবর্তিকা (হাযা বাসা'ইরু লিন্নাস - hādhā baṣā'iru lin-nās), এবং দৃঢ় প্রত্যয়ী সম্প্রদায়ের জন্য সঠিক পথনির্দেশ ও পরম রহমত (ওয়া হুদাও ওয়া রাহমাতুল লিক্বাওমিঁই ইউক্বিনূন - wa-hudaw wa-raḥmatul li-qawmiy yūqinūn)।",
    en: "This revelation constitutes illuminating insights and cognitive clarity for humanity, and authentic guidance and mercy for a people possessing deep certainty.",
    core_bn: "কুরআন মানবজাতির জন্য অন্তর্দৃষ্টি ও পরম আলোর উৎস",
    core_en: "Cognitive illumination and perceptual clarity (Basa'ir) for universal humanity",
    meta_bn: "কুরআনের প্রতিটি আয়াত মানুষের চিন্তার অন্ধকার দূর করে সত্য দেখার চোখ (বাছাইর) খুলে দেয়।",
    meta_en: "Perceptual acuity: Basa'ir functions as cognitive enhancement, upgrading human perception to decode macrocosmic and ethical reality.",
    lexicon: "بَصَائِرُ لِلنَّاسِ (baṣā'iru lin-nās): illuminating insights/clarity for humanity; هُدًى وَرَحْمَةٌ: guidance and mercy; يُوقِنُونَ: those with certainty."
  },
  21: {
    bn: "যারা ক্রমাগত পাপ ও অসৎকর্মে লিপ্ত হয় তারা কি ধারণা করে যে (আম হাসিহাল্লাযীনাইজ তারাহুস সায়্যি'আত - am ḥasiba lladhīnaj-taraḥu s-sayyi'āt), আমরা তাদেরকে সৎকর্মশীল বিশ্বাসীদের সমকক্ষ গণ্য করব (আন্নাজ'আলাহুম কাল্লাযীনা আমানূ ওয়া 'আমিলুস সালিহাত - an naj'alahum kalladhīna āmanū wa-'amilu ṣ-ṣāliḥāt)—যাতে তাদের জীবন ও মৃত্যু উভয়েই সমান হয়ে যায় (সাওয়া'আম মাহইয়াহুম ওয়া মামাতুহুম - sawā'am maḥyāhum wa-mamātuhum)? কতই না নিকৃষ্ট ও বিভ্রান্তিকর তাদের এই বিচার ও সিদ্ধান্ত (সা'আ মা ইয়াহকুমূন - sā'a mā yaḥkumūn)!",
    en: "Or do those who systematically commit corrupt transgressions presume that We shall equate them with those who have conviction and execute constructive deeds—making their mortal life and physical death identical? How thoroughly corrupt is their calculated judgment!",
    core_bn: "পাপী ও সৎকর্মশীলদের পরিণতি কখনোই এক নয়",
    core_en: "Ethical asymmetry: impossibility of equating destructive agents with constructive righteous entities",
    meta_bn: "যদি ভালো ও মন্দের পরিণতি একই হতো তবে সৃষ্টিজগত অর্থহীন হয়ে পড়ত; মহাজাগতিক ন্যায়বিচার প্রতিটি কাজের উপযুক্ত প্রতিফল নিশ্চিত করে।",
    meta_en: "Thermodynamic differentiation: justice forbids equating entropic, destructive trajectories with regenerative, constructive actions in life or death.",
    lexicon: "اجْتَرَحُوا السَّيِّئَاتِ (ijtaraḥu s-sayyi'āt): committed/earned evil deeds; سَوَاءً مَّحْيَاهُمْ وَمَمَاتُهُمْ: equal in their life and death; سَاءَ مَا يَحْكُمُونَ: evil is that which they judge."
  },
  24: {
    bn: "আর বস্তুবাদীরা বলে থাকে: 'আমাদের এই পার্থিব জীবনই তো সব (মা হিয়া ইল্লা হায়াতুনাদ দুনিয়া - mā hiya illā ḥayātuna d-dunyā); আমরা এখানেই মৃত্যুবরণ করি আর এখানেই বেঁচে থাকি (নামূতু ওয়া নাহয়া - namūtu wa-naḥyā); এবং কালের প্রবাহ ছাড়া কোনো কিছুই আমাদেরকে ধ্বংস করে না (ওয়া মা ইউহলিকুনা ইল্লাদ দাহর - wa-mā yuhlikunā illa d-dahr)।' অথচ এ বিষয়ে তাদের কোনো সুনির্দিষ্ট বৈজ্ঞানিক জ্ঞান নেই (ওয়া মা লাহুম বিযালিকা মিন 'ইলম - wa-mā lahum bidhālika min 'ilm); তারা কেবল অমূলক ধারণা ও অনুমানের অনুসরণ করছে (ইন হুম ইল্লা ইয়াজ়ুন্নূন - in hum illā yaẓunnūn)।",
    en: "And they assert: 'There is nothing beyond our immediate worldly existence; we terminate and we exist here, and nothing obliterates us except the relentless march of cosmic time (Dahr).' Yet they hold zero verifiable knowledge regarding that; they do nothing but weave baseless conjectures.",
    core_bn: "কালপ্রবাহবাদ, বস্তুবাদী দৃষ্টিভঙ্গি ও জ্ঞানের অনুপস্থিতি",
    core_en: "Deconstructive critique of philosophical naturalism, temporal entropy (Dahr), and baseless conjecture",
    meta_bn: "বস্তুবাদীরা সময় বা কালের নিয়তিকেই সব ভেবে স্রষ্টাকে অস্বীকার করে; কিন্তু সময়ের স্রষ্টা এবং সচেতন জীবনের চালিকাশক্তি পরম আল্লাহ।",
    meta_en: "Critique of temporal reductionism: attributing mortality strictly to temporal decay (al-Dahr) without recognizing teleological causality is unscientific conjecture (Zann).",
    lexicon: "إِلَّا الدَّهْرُ (illa d-dahr): except continuous time/epoch; مِنْ عِلْمٍ (min 'ilm): of verified knowledge; يَظُنُّونَ (yaẓunnūn): they conjecture, speculate."
  },
  25: {
    bn: "আর যখন তাদের সামনে আমাদের সুস্পষ্ট নিদর্শনসমূহ পাঠ করা হয়, তখন তাদের কাছে এ কথা ছাড়া কোনো যুক্তিই থাকে না (মা কানা হুজ্জাতাহুম ইল্লা - mā kāna ḥujjatahum illā) যে তারা বলে: 'তোমরা যদি সত্যবাদী হও তবে আমাদের অতীত পূর্বপুরুষদেরকে জীবিত করে নিয়ে এসো (ই'তূ বি'আবা'ইনা ইন কুনতুম সাদিক্বীন - i'tū bi-ābā'inā in kuntum ṣādiqīn)!'",
    en: "And when Our clear, unambiguous verses are communicated unto them, their sole argument is to demand: 'Resurrect and bring forth our deceased ancestors, if you are truthful in your claims!'",
    core_bn: "যুক্তিহীন হঠকারিতা ও পূর্বপুরুষদের পুনরুত্থানের দাবি",
    core_en: "Intellectual bankruptcy: deflecting verified empirical truth with impossible anecdotal demands",
    meta_bn: "সত্যকে অস্বীকার করার কোনো যৌক্তিক প্রমাণ না পেয়ে তারা অযৌক্তিক ও অসম্ভব শর্ত চাপিয়ে দিয়ে বিতর্ক এড়িয়ে যেতে চায়।",
    meta_en: "Dialectical evasion: substituting logical refutation with impossible localized demands reveals epistemological bankruptcy.",
    lexicon: "حُجَّتَهُمْ (ḥujjatahum): their argument, pretext; ائْتُوا بِـَٔابَائِنَا: bring back our fathers/ancestors."
  },
  28: {
    bn: "আর সেদিন আপনি প্রত্যেক জাতিকে তাদের ভীতি ও বিনম্রতায় নতজানু হয়ে থাকতে দেখবেন (ওয়াতারা কুল্লা উম্মাতিং জাছিয়াহ - wa-tarā kulla ummatin jāthiyah); প্রত্যেক জাতিকে তার নিজস্ব আমলনামা ও কর্ম-রেকর্ডের দিকে ডাকা হবে (কুল্লু উম্মাতিন তুদ'আ ইলা কিতাবিহা - kullu ummatin tud'ā ilā kitābihā); বলা হবে: 'তোমরা অতীতে যা কিছু করতে আজ তোমাদের তারই যথাযথ প্রতিফল দেওয়া হবে (আল-ইয়াওমা তুজযাওনা মা কুনতুম তা'মালূন - al-yawma tujzawna mā kuntum ta'malūn)।'",
    en: "And you shall behold every human civilization kneeling in reverent awe; each civilization will be summoned unto its certified record ledger: 'Today you shall be recompensed for precisely what you registered in your operational logs!'",
    core_bn: "সকল জাতির নতজানু অবস্থা ও কর্মলিপির ভিত্তিতে জবাবদিহিতা",
    core_en: "Yawm al-Jathiyah: civilizational kneeling and summoning to authenticated action logs",
    meta_bn: "কিয়ামতের দিনে কোনো জাতি বা সাম্রাজ্যের অহংকার অবশিষ্ট থাকবে না; নিখুঁতভাবে সংরক্ষিত কর্মলিপির ভিত্তিতে প্রতিটি কাজের স্বচ্ছ অডিট হবে।",
    meta_en: "Cosmic judicial audit: civilizations collapse to their knees (Jathiyah) under gravity of systemic accountability; each node audited by its information ledger (Kitab).",
    lexicon: "جَاثِيَةً (jāthiyah): kneeling, crouching in humble awe; تُدْعَىٰ إِلَىٰ كِتَابِهَا: summoned to its ledger/record; تُجْزَوْنَ: you are recompensed."
  },
  29: {
    bn: "ঘোষণা করা হবে: 'আমাদের এই মহাগ্রন্থ তোমাদের বিরুদ্ধে পরম সত্য কথা ব্যক্ত করছে (হাযা কিতাবুনা ইয়ানতিক্বু 'আলাইকুম বিল হাক্ক - hādhā kitābunā yanṭiqu 'alaykum bil-ḥaqq); নিশ্চয় তোমরা যা কিছু করতে আমরা তা অবিকল লিপিবদ্ধ ও প্রতিলিপি করে সংরক্ষণ করতাম (ইন্না কুন্না নাসতানসিখু মা কুনতুম তা'মালূন - innā kunnā nastansikhu mā kuntum ta'malūn)।'",
    en: "It will be declared: 'This is Our certified master ledger that testifies concerning you in absolute truth; indeed, We were continuously transcribing and archiving every single action you executed!'",
    core_bn: "সত্যবাদী কর্মলিপি ও নিখুঁত ডাটা আর্কাইভিং",
    core_en: "Absolute information preservation: master ledger articulating truth via continuous data replication",
    meta_bn: "মহাবিশ্বে কোনো তথ্যই হারিয়ে যায় না; মানুষের প্রতিটি ইচ্ছা, কথা এবং কর্মের নিখুঁত কপি স্রষ্টার ডাটাবেজে চিরতরে সংরক্ষিত।",
    meta_en: "Quantum information preservation: 'Nastansikhu' signifies continuous parallel transcription and archiving of human operational data, leaving zero room for informational loss.",
    lexicon: "يَنطِقُ بِالْحَقِّ (yanṭiqu bil-ḥaqq): speaks with absolute truth; نَسْتَنسِخُ (nastansikh): We transcribe, replicate, precisely log."
  },
  30: {
    bn: "অতঃপর যারা আন্তরিক বিশ্বাস স্থাপন করেছিল এবং গঠনমূলক সৎকর্ম সম্পাদন করেছিল (ফা-আম্মাল্লাযীনা আমানূ ওয়া 'আমিলুস সালিহাত - fa-amma lladhīna āmanū wa-'amilu ṣ-ṣāliḥāt), তাদের প্রতিপালক তাদেরকে তাঁর অপার রহমতের মধ্যে প্রবেশ করাবেন (ফাইউদখিলুহুম রাব্বুহুম ফী রাহমাতিহী - fayudkhiluhum rabbuhum fī raḥmatihī); এটাই তো সুস্পষ্ট মহাসাফল্য (যালিকা হুয়াল ফাওযুল মুবীন - dhālika huwa l-fawzu l-mubīn)।",
    en: "Then as for those who integrated authentic conviction and performed constructive deeds, their Sustainer will admit them into His encompassing mercy; that indeed is the manifest, definitive triumph.",
    core_bn: "বিশ্বাসী সৎকর্মশীলদের ঐশী রহমতে প্রবেশ ও সুস্পষ্ট সাফল্য",
    core_en: "Harmonic integration into divine mercy: the manifest, verified triumph (al-Fawz al-Mubin)",
    meta_bn: "নৈতিক জীবনযাপনের চূড়ান্ত প্রাপ্তি হলো স্রষ্টার অনন্ত রহমতের ছায়ায় চিরস্থায়ী প্রশান্তি ও নিরাপত্তা লাভ করা।",
    meta_en: "Systemic phase elevation: alignment with cosmic law culminates in admission into the homeostatic reservoir of divine mercy (al-Fawz al-Mubin).",
    lexicon: "فَيُدْخِلُهُمْ رَبُّهُمْ فِي رَحْمَتِهِ: their Sustainer admits them into His mercy; الْفَوْزُ الْمُبِينُ (al-fawzu l-mubīn): the clear, manifest victory/triumph."
  },
  31: {
    bn: "আর যারা কুফরি ও সত্য প্রত্যাখ্যান করেছিল তাদেরকে তিরস্কার করে বলা হবে (ওয়া আম্মাল্লাযীনা কাফারূ - wa-amma lladhīna kafarū): 'আমার আয়াতসমূহ কি তোমাদের কাছে তেলাওয়াত ও সুস্পষ্ট ব্যাখ্যা করা হতো না (আফালাম তাকুন আয়াতি তুতলা 'আলাইকুম - afalam takun āyātī tutlā 'alaykum)? কিন্তু তোমরা উদ্ধত অহংকার প্রদর্শন করেছিলে (ফাস তাকবারতুম - fastakbartum), এবং তোমরা ছিলে এক চরম অপরাধী জাতি (ওয়া কুনতুম ক্বাওমাম মুজরিমীন - wa-kuntum qawmam mujrimīn)।'",
    en: "And as for those who enacted cognitive denial, it will be declared unto them: 'Were not My verses recited before you? Yet you became filled with insolent pride and persisted as a criminal society!'",
    core_bn: "অহংকারী অপরাধীদের জবাবদিহিতা ও ভর্ৎসনা",
    core_en: "Judicial interrogation of denialists: exposing willful arrogance despite received guidance",
    meta_bn: "প্রমাণ পাওয়ার পরও যারা অহংকারবশত সত্য গ্রহণ করেনি, তাদের অপরাধ প্রমাণিত এবং তাদের কোনো ক্ষমা পাওয়ার সুযোগ নেই।",
    meta_en: "Epistemic culpability: having received clear warning (Ayat), persistent rejection driven by cognitive hubris (Istakbartum) defines active systemic criminality (Mujrimin).",
    lexicon: "أَفَلَمْ تَكُنْ ءَايَاتِي تُتْلَىٰ: were not My verses recited; فَاسْتَكْبَرْتُمْ: but you waxed arrogant; قَوْمًا مُّجْرِمِينَ: a criminal society."
  },
  33: {
    bn: "আর তারা যা কিছু অপকর্ম করেছিল তার মারাত্মক পরিণতি তাদের সামনে সুস্পষ্ট প্রকাশিত হয়ে পড়বে (ওয়া বাদা লাহুম সায়্যি'আতু মা 'আমিলূ - wa-badā lahum sayyi'ātu mā 'amilū), এবং তারা যে সত্য নিয়ে উপহাস ও ঠাট্টা-বিদ্রূপ করত তা-ই তাদেরকে চারপাশ থেকে ঘিরে ফেলবে (ওয়া হাক্বা বিহিম মা কানূ বিহী ইয়াস্তাহযি'ঊন - wa-ḥāqa bihim mā kānū bihī yastahzi'ūn)।",
    en: "And the toxic consequences of the deeds they executed will become visibly apparent before them, and that very retribution which they were accustomed to ridicule will thoroughly envelop them.",
    core_bn: "কৃতকর্মের ধ্বংসাত্মক পরিণতির চাক্ষুষ প্রকাশ ও উপহাসকারীদের ঘেরাও",
    core_en: "Thermodynamic emergence: visible manifestation and total envelopment by consequences previously mocked",
    meta_bn: "মানুষ যা করে তা কখনো হারিয়ে যায় না; যে পাপকে মানুষ সামান্য মনে করে নিয়ে উপহাস করত, সেই পাপের সমষ্টিই অবশেষে তাকে গ্রাস করে ধ্বংস করে ফেলে।",
    meta_en: "Consequence manifestation: systemic entropy generated by bad actions (Sayyi'at) collapses back upon the perpetrator (Haqa bihim), executing immutable causality.",
    lexicon: "وَبَدَا لَهُمْ (wa-badā lahum): and became apparent unto them; حَاقَ بِهِم (ḥāqa bihim): enveloped, engulfed them; يَسْتَهْزِءُونَ: they used to mock."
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

// Clean any bracket remnants across all ayahs in Surah 45
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 45.`);

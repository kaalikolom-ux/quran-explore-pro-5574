const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/29.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "আলিফ-লাম-মীম (Alif-Lām-Mīm); এগুলো মহাজাগতিক তথ্যের সংকেতবাহী বর্ণমালা।",
    en: "Alif, Lam, Meem. Disconnected systemic heralds of cosmic revelation.",
    core_bn: "ঐশ্বরিক সংকেতের সূচনা",
    core_en: "Symbolic foundational letters of divine transmission",
    meta_bn: "গভীর মনোযোগ আকর্ষণের জন্য ব্যবহৃত সংকেতবাহী অক্ষর।",
    meta_en: "Algorithmic letters stimulating mental focus before profound truths.",
    lexicon: "الم (alif lām mīm): foundational symbolic letters."
  },
  2: {
    bn: "মানুষ কি মনে করে যে তারা কেবল মুখে 'আমরা ঈমান এনেছি' এ কথা বললেই তাদেরকে ছেড়ে দেওয়া হবে, অথচ তাদেরকে বাস্তব জীবনের সংকট ও পরীক্ষার কষ্টিপাথরে যাচাই করা হবে না (ওয়াহুম লা ইউফতানূন - wa-hum lā yuftanūn)?",
    en: "Do people calculate that they will be left alone simply by professing 'We have attained conviction,' without being subjected to rigorous empirical testing and existential trials?",
    core_bn: "ঈমানের দাবি ও পরীক্ষার অপরিহার্যতা",
    core_en: "Imperative of empirical testing to validate conviction",
    meta_bn: "শুধু মৌখিক দাবি যথেষ্ট নয়; বাস্তব জীবনে প্রতিকূলতার মধ্য দিয়েই বিশ্বাসের সত্যতা প্রমাণিত হয়।",
    meta_en: "Conviction is an empirical hypothesis that must be rigorously stress-tested through existential trials.",
    lexicon: "أَحَسِبَ النَّاسُ: do people calculate; آمَنَّا: we believed; لَا يُفْتَنُونَ: not be tested/refined."
  },
  4: {
    bn: "নাকি যারা ধ্বংসাত্মক কুকর্মে লিপ্ত তারা ধারণা করে যে তারা আমাদের হিসাব ও নিয়ন্ত্রণকে অতিক্রম করে পালিয়ে যেতে পারবে (আই ইয়াসবিক্বূনা - an yasbiqūnā)? তাদের এই মনগড়া সিদ্ধান্ত ও বিচার কতই না মন্দ!",
    en: "Or do those who perpetrate destructive evil calculate that they can outrun Our systemic justice? How wretched is their flawed judgment!",
    core_bn: "কুকর্মীদের বিচার থেকে পলায়নের অসম্ভবতা",
    core_en: "Impossibility of transgressors evading immutable systemic justice",
    meta_bn: "মহাবিশ্বের প্রাকৃতিক নীতিকে ফাঁকি দিয়ে অপরাধীরা কখনো চিরতরে পার পেতে পারে না।",
    meta_en: "Destructive agents cannot outpace the equilibrium-restoring mechanics of cosmic law.",
    lexicon: "يَعْمَلُونَ السَّيِّئَاتِ: commit evil deeds; يَسْبِقُونَا: outrun/escape Us; سَاءَ مَا يَحْكُمُونَ: evil is what they judge."
  },
  7: {
    bn: "আর যারা সত্যে অবিচল বিশ্বাস স্থাপন করেছে এবং গঠনমূলক সৎকর্ম সম্পাদন করেছে, আমরা অবশ্যই তাদের পূর্ববর্তী ত্রুটি-বিচ্যুতিগুলোকে সম্পূর্ণরূপে মার্জনা ও নিষ্ক্রিয় করব (লানূকাফফিরান্না 'আনহুম - lanukaffiranna 'anhum) এবং তারা যা সম্পাদন করত তার চেয়েও উৎকৃষ্টতম প্রতিদান তাদের প্রদান করব।",
    en: "And those who place verified conviction and execute constructive deeds—We will surely neutralize their negative liabilities and reward them according to the finest of what they used to accomplish.",
    core_bn: "ত্রুটিমোচন ও সৎকর্মের শ্রেষ্ঠ প্রতিদান",
    core_en: "Neutralization of past systemic liabilities and enhanced rewards for constructive virtue",
    meta_bn: "সৎকর্মের ইতিবাচক প্রভাব অতীতের নেতিবাচক ভুলগুলোকে ধুয়ে মুছে পরিশুদ্ধ করে।",
    meta_en: "Consistent constructive actions actively remediate prior liabilities, maximizing net return.",
    lexicon: "لَنُكَفِّرَنَّ عَنْهُمْ: We will surely expiate from them; سَيِّئَاتِهِمْ: their evil deeds; أَحْسَنَ: best."
  },
  8: {
    bn: "আর আমরা মানুষকে তার পিতা-মাতার প্রতি সর্বোত্তম সদয় আচরণের নির্দেশ দিয়েছি (হুসনান - ḥusnan); তবে তারা দুজন যদি তোমার সাথে এমন কোনো কিছুকে আমার অংশীদার সাব্যস্ত করার জন্য চাপ বা জোর প্রয়োগ করে (জাহাদাকা - jāhadāka) যার পেছনে তোমার কোনো বৈজ্ঞানিক ও বস্তুনিষ্ঠ জ্ঞান নেই, তবে তাদের সেই বিষয়ে আনুগত্য কোরো না; আমার সমীপে তোমাদের সকলের প্রত্যাবর্তন, অতঃপর তোমরা যা করতে সে সম্পর্কে আমি তোমাদের স্পষ্টভাবে অবহিত করব।",
    en: "And We have enjoined upon human beings constructive benevolence toward parents; but if they exert pressure upon you to associate with Me that regarding which you possess zero empirical knowledge, do not obey them; unto Me is your ultimate return, and I will thoroughly inform you of what you practiced.",
    core_bn: "পিতা-মাতার প্রতি সদাচরণ ও শিরকে আপসহীনতা",
    core_en: "Filial benevolence balanced against uncompromising rational monotheism",
    meta_bn: "পিতা-মাতার প্রতি সর্বোচ্চ সম্মান প্রদর্শনীয়, কিন্তু ভিত্তিহীন অন্ধ বিশ্বাস চাপিয়ে দিলে তা প্রত্যাখ্যান করাই ন্যায়ের দাবি।",
    meta_en: "Filial respect is mandatory, but subordination to scientifically baseless dogma remains impermissible.",
    lexicon: "بِوَالِدَيْهِ حُسْنًا: goodness to parents; جَاهَدَاكَ: strive against you; لَيْسَ لَكَ بِهِ عِلْمٌ: you have no knowledge."
  },
  9: {
    bn: "আর যারা সত্যে বিশ্বাস স্থাপন করেছে এবং গঠনমূলক সংস্কারকর্ম করেছে, আমরা অবশ্যই তাদেরকে বিশ্বস্ত সৎকর্মশীলদের পরম সান্নিধ্যে প্রবিষ্ট করব।",
    en: "And those who establish conviction and execute constructive righteous deeds—We will surely incorporate them into the ranks of the righteous.",
    core_bn: "সৎকর্মশীলদের কাফেলায় অন্তর্ভুক্তি",
    core_en: "Systemic integration into the collective assembly of righteous reformers",
    meta_bn: "সততার সাথে কর্ম সম্পাদন করলে মহাবিশ্বের শ্রেষ্ঠ মানুষের কাফেলায় স্থান পাওয়া নিশ্চিত হয়।",
    meta_en: "Practicing righteous alignment integrates the individual into the eternal community of the virtuous.",
    lexicon: "لَنُدْخِلَنَّهُمْ: We will surely admit them; فِي الصَّالِحِينَ: among the righteous."
  },
  13: {
    bn: "আর তারা অবশ্যই নিজেদের অপরাধের ভারী বোঝা বহন করবে এবং নিজেদের বোঝার সাথে অন্যের বিভ্রান্ত করার অতিরিক্ত বোঝাও তাদের ওপর চাপবে (আসক্বা-লাম মা'আ আসক্বা-লিহিম - athqālan ma'a athqālihim); এবং তারা যেসব মনগড়া মিথ্যাচার তৈরি করত, মহাপ্রলয়ের দিনে সে সম্পর্কে তাদেরকে অবশ্যই কঠোরভাবে জিজ্ঞাসাবাদ করা হবে।",
    en: "And they will unquestionably bear their own heavy burdens alongside additional loads resulting from those they misled; and they will certainly be interrogated on the Day of Resurrection concerning the falsehoods they fabricated.",
    core_bn: "অন্যকে পথভ্রষ্ট করার দ্বিগুণ দায়ভার",
    core_en: "Compounded systemic liability: bearing personal burdens plus responsibility for misleading others",
    meta_bn: "যারা নিজেরা পাপ করে এবং অন্যদেরকেও পাপের প্ররোচনা দেয়, তারা উভয় অপরাধের সমন্বিত দায় বহন করবে।",
    meta_en: "Misleading others exponentially compounds an agent's entropy debt on the Day of Reckoning.",
    lexicon: "أَثْقَالَهُمْ (athqālahum): their heavy burdens; مَّعَ أَثْقَالِهِمْ: alongside their burdens; يَفْتَرُونَ: they invent."
  },
  14: {
    bn: "আর নিশ্চয়ই আমরা নূহকে তার সম্প্রদায়ের প্রতি প্রেরণ করেছিলাম, অতঃপর সে তাদের মাঝে পঞ্চাশ বছর কম এক হাজার বছর অবস্থান করেছিল; অতঃপর এক সর্বগ্রাসী প্রলয়ঙ্করী মহাপ্লাবন (আত-ত্বূফানু - aṭ-ṭūfānu) তাদেরকে নিমজ্জিত ও গ্রাস করল, কারণ তারা ছিল ক্রমাগত সীমালঙ্ঘনকারী অত্যাচারী।",
    en: "And We certainly dispatched Noah to his civilization, and he remained among them for a thousand years less fifty years; then the catastrophic hydrological deluge seized them while they were entrenched in systemic tyranny.",
    core_bn: "নূহের সুদীর্ঘ দাওয়াত ও মহাপ্লাবনের পরিণতি",
    core_en: "Noah's prolonged endurance across centuries and the catastrophic hydrological deluge",
    meta_bn: "শত শত বছরের অহ্বান সত্ত্বেও সংশোধন না হলে ভূপ্রাকৃতিক মহাপ্লাবন সভ্যতাকে ভাসিয়ে নিয়ে নতুন অধ্যায় সূচনা করে।",
    meta_en: "Persistent civilizational recalcitrance over centuries precipitates a catastrophic hydrodynamic ecosystem reset.",
    lexicon: "أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا: a thousand years minus fifty years; الطُّوفَانُ (aṭ-ṭūfānu): the deluge/flood; ظَالِمُونَ: wrongdoers."
  },
  15: {
    bn: "অতঃপর আমরা তাকে এবং সেই বিশেষ নৌযানের আরোহীদের (আসহাবাস সাফীনাহ - aṣḥāba s-safīnah) সুরক্ষিতভাবে উদ্ধার করলাম এবং এই ঐতিহাসিক ঘটনাকে সমগ্র সৃষ্টিজগতের জন্য এক চিরন্তন প্রামাণ্য নিদর্শন (আয়াতাল লিল-'আলামীন - āyatan lil-'ālamīn) হিসেবে স্থাপন করলাম।",
    en: "But We safely delivered him and the companions of the hydrodynamic Ark, and We established it as an enduring empirical sign for all civilizations.",
    core_bn: "জাহাজের আরোহীদের রক্ষা ও মহাজাগতিক শিক্ষা",
    core_en: "Hydrodynamic preservation of the Ark and its establishment as a universal historical monument",
    meta_bn: "জাহাজে আরোহণকারী সত্যপন্থীদের রক্ষা পাওয়া ভবিষ্যৎ মানবজাতির জন্য এক মহান প্রতীক।",
    meta_en: "Preserving the seed of civilization through naval engineering stands as an enduring empirical sign.",
    lexicon: "أَصْحَابَ السَّفِينَةِ (aṣḥāba s-safīnah): companions of the ship; آيَةً لِّلْعَالَمِينَ: a sign for the worlds."
  },
  18: {
    bn: "আর তোমরা যদি এই সত্যকে অস্বীকার করো, তবে জেনে রাখো তোমাদের পূর্ববর্তী বহু জাতিও সত্যকে একইভাবে অস্বীকার করেছিল; আর একজন রসূলের দায়িত্ব কেবল সুস্পষ্টভাবে সত্য বার্তা পৌঁছে দেওয়া ছাড়া আর কিছু নয় (আল-বালাগ্বুল মুবীন - al-balāghu l-mubīn)।",
    en: "And if you deny the message, prior nations before you likewise denied; and the obligation upon the messenger is nothing other than articulate, transparent notification.",
    core_bn: "বার্তাবাহকের দায়িত্ব কেবল সুস্পষ্ট তথ্য জ্ঞাপন",
    core_en: "Messenger's duty strictly limited to articulate, transparent transmission of truth",
    meta_bn: "কাউকে জোর করে বিশ্বাস করানো রসূলের কাজ নয়; যুক্তির সাথে সত্য তুলে ধরাই তাঁর একমাত্র দায়িত্ব।",
    meta_en: "The duty of an enlightened guide is uncorrupted transparent transmission, leaving cognitive agency to listeners.",
    lexicon: "الْبَلَاغُ الْمُبِينُ (al-balāghu l-mubīn): clear, articulate notification."
  },
  21: {
    bn: "তিনি তাঁর সার্বজনীন সুনির্দিষ্ট নিয়ম অনুযায়ী যাকে ইচ্ছা শাস্তি দেন এবং যার প্রতি ইচ্ছা রহমত বর্ষণ করেন; আর তাঁর কাছেই তোমাদেরকে সার্বিকভাবে ফিরিয়ে আনা হবে (তুকল্যাবূন - tuqlabūn)।",
    en: "He administers retribution upon whoever warrants it by cosmic law and bestows mercy upon whoever warrants it; and unto Him you will ultimately be returned.",
    core_bn: "শাস্তি ও রহমতের পরম বিধান",
    core_en: "Cosmic justice and sovereign dispensation of mercy and retribution",
    meta_bn: "মহাবিশ্বের প্রতিটি ঘটনা পূর্বনির্ধারিত ঐশ্বরিক ভারসাম্য ও প্রাকৃতিক ন্যায়ের অধীন।",
    meta_en: "Mercy and accountability operate under infallible systemic criteria governed by the ultimate Sovereign.",
    lexicon: "يُعَذِّبُ مَن يَشَاءُ: punishes whom He wills; يَرْحَمُ: has mercy; تُقْلَبُونَ (tuqlabūna): you are overturned/returned."
  },
  26: {
    bn: "অতঃপর লূত তার প্রতি বিশ্বাস স্থাপন করল; এবং ইব্রাহীম ঘোষণা করল: 'নিশ্চয়ই আমি আমার প্রতিপালকের নির্দেশিত পথে হিজরত ও প্রস্থান করছি (মুহাজিরুন ইলা রাব্বী - muhājirun ilā rabbī); নিশ্চয়ই তিনি মহাপরাক্রমশালী অজেয় (আল-আযীয - al-'azīz) এবং পরম প্রজ্ঞাবান ও কৌশলী (আল-হাকীম - al-ḥakīm)।'",
    en: "And Lot placed conviction in his message; and Abraham declared: 'Indeed, I am emigrating in devotion to my Sustainer; indeed, He is the Almighty, the All-Wise.'",
    core_bn: "লূতের ঈমান ও ইব্রাহীমের ঐতিহাসিক হিজরত",
    core_en: "Lot's conviction and Abraham's geopolitical emigration toward divine purpose",
    meta_bn: "সত্যের স্বার্থে স্বদেশ ও পরিবেশ ত্যাগ করে নতুন ভূমিতে আদর্শ প্রতিষ্ঠার নামই হিজরত।",
    meta_en: "Strategic emigration decouples ethical reformers from hostile oppressive environments to establish new paradigms.",
    lexicon: "فَآمَنَ لَهُ لُوطٌ: Lot believed him; مُهَاجِرٌ (muhājirun): emigrant; الْعَزِيزُ الْحَكِيمُ: Almighty, Wise."
  },
  27: {
    bn: "আর আমরা তাকে দান করলাম ইসহাক্ব ও ইয়া'কূব, এবং তার ভবিষ্যৎ বংশধরদের মাঝে নবুওয়াত ও ঐশ্বরিক কিতাবের উত্তরাধিকার স্থাপন করলাম; এবং আমরা তাকে এই পার্থিব জীবনেই তার যথাযথ প্রতিদান প্রদান করেছিলাম, আর আখেরাতেও সে অবশ্যই পরম সৎকর্মশীলদের অন্তর্ভুক্ত।",
    en: "And We granted him Isaac and Jacob, and established within his genetic lineage the heritage of prophethood and scripture, and We bestowed upon him his recompense in this world; and in the Hereafter he is unquestionably among the righteous.",
    core_bn: "ইব্রাহীমী বংশধারায় নবুওয়াত ও কিতাবের প্রবাহ",
    core_en: "Prophetic and scriptural succession endowed upon Abraham's progeny",
    meta_bn: "ত্যাগের পুরস্কার হিসেবে ইব্রাহীমের বংশধরদের থেকেই পৃথিবীর প্রধান আসমানি ধর্মগুলোর আগমন ঘটেছে।",
    meta_en: "Sincere existential sacrifice yields multi-generational spiritual legacy and systemic global impact.",
    lexicon: "إِسْحَاقَ وَيَعْقُوبَ: Isaac and Jacob; النُّبُوَّةَ وَالْكِتَابَ: prophethood and scripture; الصَّالِحِينَ: the righteous."
  },
  28: {
    bn: "আর স্মরণ করো লূতের কথা, যখন সে তার সম্প্রদায়কে বলেছিল: 'নিশ্চয়ই তোমরা এমন এক প্রকৃতি-বিরুদ্ধ চরম বিকৃত আচরণ করছ (আল-ফাহিশাহ - al-fāḥishah), যা তোমাদের পূর্বে সমগ্র সৃষ্টিজগতের কেউ কখনো করেনি!'",
    en: "And recall Lot when he said to his people: 'Indeed, you commit an unprecedented biological perversion such as no civilization in the world has ever committed before you!'",
    core_bn: "অভূতপূর্ব যৌন বিকৃতির বিরুদ্ধে লূতের ঘোষণা",
    core_en: "Lot confronting unprecedented biological deviance within the human historical record",
    meta_bn: "প্রকৃতির নিয়ম লঙ্ঘন করে নতুন নতুন বিকৃতি উদ্ভাবন করা সমাজ ধ্বংসের অন্যতম প্রধান কারণ।",
    meta_en: "Innovating unnatural biological behaviors destabilizes demographic continuity and societal equilibrium.",
    lexicon: "الْفَاحِشَةَ (al-fāḥishata): grave immorality; مَا سَبَقَكُم بِهَا: none preceded you with it; الْعَالَمِينَ: the worlds."
  },
  30: {
    bn: "সে ব্যাকুল হয়ে প্রার্থনা করল: 'হে আমার প্রতিপালক! এই বিশৃঙ্খলা সৃষ্টিকারী ধ্বংসাত্মক অপরাধীদের (আল-মুফসিদীন - al-mufsidīn) বিরুদ্ধে তুমি আমাকে সাহায্য ও শক্তি দান করো।'",
    en: "He prayed: 'My Sustainer! Grant me victory and support against the corruptive destroyers.'",
    core_bn: "ফাসাদ সৃষ্টিকারীদের বিরুদ্ধে ঐশ্বরিক সাহায্য প্রার্থনা",
    core_en: "Plea for divine intervention against incorrigible societal corrupters",
    meta_bn: "যখন মানবীয় সংস্কারের সব প্রচেষ্টা ব্যর্থ হয়, তখন স্রষ্টার প্রতিবিধানের ওপর ভরসা করা ছাড়া পথ থাকে না।",
    meta_en: "When ethical persuasion is met with chronic hostility, appeal to supreme systemic justice becomes imperative.",
    lexicon: "انصُرْنِي (unṣurnī): help/give victory to me; الْقَوْمِ الْمُفْسِدِينَ: corrupting people."
  },
  31: {
    bn: "আর যখন আমাদের বার্তাবাহক ফেরেশতারা ইব্রাহীমের সমীপে শুভসংবাদ নিয়ে উপস্থিত হলো, তখন তারা জানাল: 'আমরা এই ধ্বংসকামী জনপদের অধিবাসীদেরকে সমূলে বিনাশ করব; নিশ্চয়ই এর বাসিন্দারা চরম অত্যাচারী ও সীমালঙ্ঘনকারী।'",
    en: "And when Our emissaries arrived before Abraham with glad tidings, they stated: 'We are designated to collapse the inhabitants of this city; indeed, its people have been perpetual oppressors.'",
    core_bn: "সুসংবাদের পাশাপাশি ধ্বংসের ডিক্রি জারি",
    core_en: "Angelic emissaries announcing birth of progeny alongside imminent destruction of corrupt cities",
    meta_bn: "একদিকে নতুন জীবনের শুভ সূচনা, অন্যদিকে অবিচারক পাপীদের অবধারিত বিনাশ—এভাবেই মহাবিশ্বের ভারসাম্য রক্ষা পায়।",
    meta_en: "Cosmic renewal operates simultaneously through generating righteous progeny and terminating terminal corruption.",
    lexicon: "رُسُلُنَا (rusulunā): Our messengers; مُهْلِكُو أَهْلِ هَٰذِهِ الْقَرْيَةِ: destroyers of this town; ظَالِمِينَ: wrongdoers."
  },
  32: {
    bn: "ইব্রাহীম উদ্বেগের সাথে বলল: 'সেখানে তো লূত রয়েছে!' তারা বলল: 'সেখানে কারা বসবাস করছে আমরা তা খুব ভালো করেই অবগত আছি; আমরা অবশ্যই তাকে এবং তার পরিবারবর্গকে উদ্ধার ও রক্ষা করব, কেবল তার স্ত্রী ব্যতীত, যে ধ্বংসপ্রাপ্তদের অন্তর্ভুক্ত হয়ে পেছনে থাকবে।'",
    en: "Abraham interjected: 'Indeed, Lot is living within it.' They replied: 'We possess comprehensive knowledge of who is within it; we will certainly deliver him and his household, except his wife—she is determined to be among the doomed stragglers left behind.'",
    core_bn: "নির্দোষদের সুরক্ষা ও নির্দিষ্ট ধ্বংসের নির্ভুলতা",
    core_en: "Targeted precision of divine judgment sparing the righteous while isolating compromised agents",
    meta_bn: "ঐশ্বরিক শাস্তি অন্ধভাবে আপতিত হয় না; প্রতিটি নিরীহ ও সৎ মানুষকে নিখুঁতভাবে রক্ষা করা হয়।",
    meta_en: "Cosmic retribution employs surgical precision, insulating the innocent while removing the complicit.",
    lexicon: "فِيهَا لُوطًا: Lot is in it; نَحْنُ أَعْلَمُ: We are most knowing; الْغَابِرِينَ: those who stay behind."
  },
  33: {
    bn: "আর যখন আমাদের দূতগণ লূতের কাছে পৌঁছাল, তখন সে তাদের নিরাপত্তার আশঙ্কায় বিষাদগ্রস্ত হলো এবং তাদের আগমনে নিজেকে অত্যন্ত অসহায় ও সংকটাপন্ন মনে করল; তখন তারা বলল: 'তুমি বিন্দুমাত্র ভয় পেয়ো না এবং কোনো বিষাদগ্রস্ত হয়ো না; আমরা অবশ্যই তোমাকে ও তোমার পরিবারকে রক্ষা করব, কেবল তোমার স্ত্রী ছাড়া, যে ধ্বংসের মধ্যে পেছনে রয়ে যাবে।'",
    en: "And when Our emissaries reached Lot, he was deeply distressed on their account and felt powerlessly constrained to protect them; but they assured him: 'Fear not, nor grieve! We are to deliver you and your household, except your wife; she is among those left behind to perish.'",
    core_bn: "মেহমানদের সুরক্ষায় ব্যাকুলতা ও পরম অভয়বাণী",
    core_en: "Anxiety over guest protection dispelled by angelic identity and assurance of salvation",
    meta_bn: "আতিথেয়তা ও সুরক্ষার উদ্বেগ যখন চরম রূপ নেয়, তখন ঐশ্বরিক উদ্ধারবার্তা এসে সমস্ত ভয় দূর করে দেয়।",
    meta_en: "Acute protective vulnerability is superseded by transcendent reassurance of absolute security.",
    lexicon: "ضَاقَ بِهِمْ ذَرْعًا: felt utterly constrained; لَا تَخَفْ وَلَا تَحْزَنْ: fear not nor grieve; مُنَجُّوكَ: your deliverers."
  },
  34: {
    bn: "'নিশ্চয়ই আমরা এই জনপদের অধিবাসীদের ওপর আকাশ থেকে এক মহাপ্রলয়ঙ্করী অগ্নিকুণ্ড ও ধ্বংসাত্মক দুর্যোগ (রিজযাম মিনাস সামা'ই - rijzan mina s-samā'i) বর্ষণ করতে যাচ্ছি, কারণ তারা অবিরত প্রাকৃতিক সীমা লঙ্ঘন করত।'",
    en: "'Indeed, we are about to precipitate down upon the inhabitants of this municipality a catastrophic bombardment from the sky because of their persistent moral and biological transgressions.'",
    core_bn: "মহাজাগতিক ও বায়ুমণ্ডলীয় বিপর্যয়ের বর্ষণ",
    core_en: "Atmospheric bombardment and brimstone calamity punishing systemic transgression",
    meta_bn: "ভূতাত্ত্বিক ও মহাজাগতিক শক্তির আঘাত নেমে এসে দুর্নীতিগ্রস্ত পৌর এলাকাকে সম্পূর্ণরূপে ভস্মীভূত করে দেয়।",
    meta_en: "Atmospheric mineral ejecta enforces catastrophic reset upon biologically perverse societies.",
    lexicon: "رِجْزًا مِّنَ السَّمَاءِ (rijzan mina s-samā'i): calamity/punishment from the sky; يَفْسُقُونَ: they transgress."
  },
  35: {
    bn: "আর নিশ্চয়ই আমরা এই ধ্বংসপ্রাপ্ত জনপদের ধ্বংসাবশেষে এক সুস্পষ্ট প্রামাণ্য প্রত্নতাত্ত্বিক নিদর্শন অবশিষ্ট রেখে দিয়েছি সেই জনগোষ্ঠীর জন্য যারা যুক্তিনিষ্ঠভাবে চিন্তাভাবনা করে (লিক্বাওমিই ইয়া'ক্বিলূন - li-qawmin ya'qilūn)।",
    en: "And We have certainly preserved of its geological ruins a clear, unmistakable evidentiary sign for a people who employ analytical reason.",
    core_bn: "প্রত্নতাত্ত্বিক নিদর্শন ও যুক্তিপ্রয়োগকারীদের শিক্ষা",
    core_en: "Archaeological preservation of ruins as empirical evidence for analytical minds",
    meta_bn: "মৃত সাগরের অববাহিকায় সংরক্ষিত ঐতিহাসিক ধ্বংসাবশেষ আজও চিন্তাশীল মানুষের জন্য সত্যের জ্বলন্ত প্রমাণ।",
    meta_en: "Preserved geological ruins stand as empirical data for those utilizing cognitive faculties.",
    lexicon: "تَرَكْنَا مِنْهَا آيَةً بَيِّنَةً: We left thereof a clear sign; يَعْقِلُونَ: use reason."
  },
  37: {
    bn: "কিন্তু তারা তাকে মিথ্যাবাদী বলে উড়িয়ে দিল; অতঃপর এক বিধ্বংসী তীব্র ভূকম্পন ও টেকটনিক আঘাত (আর-রাজফাহ - ar-rajfah) তাদেরকে পাকড়াও করল এবং তারা নিজেদের বসতবাড়ির ভেতর উপুড় হয়ে নিথর লাশে পরিণত হলো (জাছিমীন - jāthimīn)।",
    en: "But they rejected him with denial; whereupon a violent tectonic earthquake seized them, leaving them lifeless and motionless, collapsed prone within their ruined dwellings.",
    core_bn: "তীব্র ভূকম্পন ও উপুড় হয়ে নিথর মৃত্যু",
    core_en: "Violent tectonic seismic shockwave collapsing deniers motionless inside their dwellings",
    meta_bn: "ভূগর্ভস্থ টেকটনিক শক্তির প্রবল আলোড়নে অবাধ্য জাতি মুহূর্তেই প্রাণহীন লাশে পরিণত হয়।",
    meta_en: "High-magnitude tectonic seismicity terminates civilizational arrogance in a single kinetic pulse.",
    lexicon: "الرَّجْفَةُ (ar-rajfatu): violent tremor/earthquake; جَاثِمِينَ (jāthimīna): fallen prostrate/lifeless."
  },
  38: {
    bn: "এবং স্মরণ করো আদ ও সামূদ জাতির কথা; তাদের বিধ্বস্ত আবাসস্থলের ধ্বংসাবশেষ থেকেই তাদের করুণ পরিণতি তোমাদের সামনে সুস্পষ্টভাবে উদ্ভাসিত হয়েছে; শয়তান তাদের নিজস্ব মানসিকতায় তাদের অপকর্মগুলোকে আকর্ষণীয় করে দেখিয়েছিল এবং তাদেরকে সত্যের পথ থেকে নিবৃত্ত করেছিল, যদিও তারা ছিল প্রযুক্তিগতভাবে অত্যন্ত প্রখর দূরদৃষ্টি ও বুদ্ধিমত্তার অধিকারী (মুস্তাবসিরীন - mustabṣirīn)।",
    en: "And recall Aad and Thamud; their catastrophic fate has been made transparent to you from their surviving archaeological ruins; demonic delusions made their destructive actions appear alluring to them, diverting them from the path of truth, even though they were endowed with acute perception and keen intelligence.",
    core_bn: "আদ ও সামূদের প্রত্নতাত্ত্বিক প্রমাণ ও বুদ্ধিবৃত্তিক বিভ্রান্তি",
    core_en: "Archaeological ruins of Aad and Thamud: high intellectual intelligence failing due to moral blindness",
    meta_bn: "বিজ্ঞান ও প্রযুক্তিতে চরম উন্নত জাতিও যদি নৈতিকতা হারায়, তবে তাদের উন্নত বুদ্ধিও তাদের ধ্বংস ঠেকাতে পারে না।",
    meta_en: "Advanced cognitive and technological intelligence offers zero protection when detached from moral truth.",
    lexicon: "مَسَاكِنِهِمْ: their dwellings; زَيَّنَ: made alluring; مُسْتَبْصِرِينَ (mustabṣirīna): endowed with perception."
  },
  39: {
    bn: "এবং স্মরণ করো কারূন, ফেরাউন ও হামানের কথা; মূসা তাদের সমীপে অকাট্য প্রামাণ্য নিদর্শন নিয়ে এসেছিল, কিন্তু তারা পৃথিবীতে চরম অহংকার ও স্বেচ্ছাচারিতা প্রদর্শন করল; অথচ তারা আমাদের শাস্তির নিয়ন্ত্রণ এড়িয়ে আগে বেড়ে পালিয়ে যেতে সক্ষম হয়নি (মা কানূ সাবিক্বীন - mā kānū sābiqīn)।",
    en: "And recall Korah, Pharaoh, and Haman; Moses brought them explicit empirical evidences, yet they grew arrogantly tyrannical across the earth; but they were entirely unable to outrun or escape Our justice.",
    core_bn: "ধনী, শাসক ও মন্ত্রীর জোটের পতন",
    core_en: "Fall of the oligarchic triumvirate: capital (Korah), state tyranny (Pharaoh), and bureaucratic executive (Haman)",
    meta_bn: "অর্থ, রাজনীতি ও আমলাতন্ত্রের অপবিত্র জোট সত্যের শক্তির সামনে কখনো স্থায়ী হতে পারে না।",
    meta_en: "The coalition of oligarchic wealth, totalitarian statehood, and executive bureaucracy cannot escape justice.",
    lexicon: "قَارُونَ وَفِرْعَوْنَ وَهَامَانَ: Korah, Pharaoh, and Haman; اسْتَكْبَرُوا: grew arrogant; سَابِقِينَ: outrunners/escapers."
  },
  43: {
    bn: "আর এই সব বাস্তবসম্মত বৈজ্ঞানিক রূপক ও দৃষ্টান্ত আমরা মানবজাতির চিন্তার জন্য উপস্থাপন করি; কিন্তু কেবল প্রকৃত জ্ঞান ও গবেষণার অধিকারী লোকেরাই (আল-'আলিমূন - al-'ālimūn) এর গভীর তাৎপর্য যুক্তি দিয়ে অনুধাবন করতে সক্ষম হয় (মা ইয়া'ক্বিলুহা - mā ya'qiluhā)।",
    en: "And these analytical allegories and models We present to humanity; but none can comprehend their profound reality except those endowed with rigorous knowledge and scientific understanding.",
    core_bn: "কুরআনিক উপমার গভীরতা ও জ্ঞানীদের উপলব্ধি",
    core_en: "Quranic parables and scientific models decodable only by rigorous scientific researchers",
    meta_bn: "কুরআনের রূপকগুলো সাধারণ গল্প নয়, বরং গভীর বৈজ্ঞানিক সত্যের প্রতীক যা কেবল বিদ্বানরাই অনুধাবন করতে পারেন।",
    meta_en: "Cosmic allegories embedded in revelation are decoded exclusively through scientific and cognitive rigor.",
    lexicon: "الْأَمْثَالُ (al-amthālu): parables/models; يَعْقِلُهَا: comprehends/reasons it; الْعَالِمُونَ: those of knowledge."
  },
  46: {
    bn: "আর তোমরা পূর্ববর্তী কিতাবধারীদের সাথে সর্বোত্তম, মার্জিত ও যুক্তিনিষ্ঠ পদ্ধতি ছাড়া বিতর্ক কোরো না (ইল্লা বিল্লাতী হিয়া আহসান - illā bi-llatī hiya aḥsan), তবে তাদের মধ্যকার যারা সুস্পষ্ট সীমালঙ্ঘন ও অবিচার করে তারা ছাড়া; এবং স্পষ্ট ঘোষণা দাও: 'আমাদের প্রতি যা নাযিল হয়েছে এবং তোমাদের প্রতি যা নাযিল হয়েছিল আমরা সে সমস্ত সত্যে বিশ্বাস স্থাপন করেছি; এবং আমাদের উপাস্য ও তোমাদের উপাস্য এক ও অদ্বিতীয় পরম সত্তা, এবং আমরা একমাত্র তাঁরই সমীপে অনুগত ও আত্মনিবেদিত (মুসলিমূন - muslimūn)।'",
    en: "And do not debate with the People of the Scripture except through the most constructive, respectful and rational manner, except for those among them who commit active injustice; and declare: 'We believe in that which has been revealed to us and revealed to you; our God and your God is One, and unto Him we are peaceful submitters.'",
    core_bn: "মার্জিত যুক্তিভিত্তিক সংলাপ ও একত্ববাদে ঐক্য",
    core_en: "Constructive ecumenical dialogue and shared commitment to cosmic monotheism",
    meta_bn: "মতভিন্নতার মাঝেও ভদ্রতা, উচ্চ নৈতিকতা ও মৌলিক ঐক্যের ভিত্তি বজায় রেখে আলোচনা করাই কুরআনি শিষ্টাচার।",
    meta_en: "Interfaith dialogue must be conducted on the highest planes of rational empathy and foundational monotheism.",
    lexicon: "بِالَّتِي هِيَ أَحْسَنُ: that which is best; إِلَٰهُنَا وَإِلَٰهُكُمْ وَاحِدٌ: our God and your God is One; مُسْلِمُونَ: submitters."
  },
  47: {
    bn: "আর এভাবেই আমরা তোমার প্রতি এই প্রামাণ্য কিতাব অবতীর্ণ করেছি; অতএব যাদেরকে আমরা পূর্ববর্তী শাস্ত্রজ্ঞান দান করেছিলাম তারা এতে বিশ্বাস স্থাপন করে, এবং এদের মধ্য থেকেও অনেকে এতে বিশ্বাস স্থাপন করে; আর সত্যের প্রতি একগুঁয়ে অস্বীকারকারীরা ছাড়া অন্য কেউ আমাদের নিদর্শনসমূহকে সরাসরি প্রত্যাখ্যান করে না।",
    en: "And thus have We sent down to you this Book; so those to whom We gave previous textual knowledge believe in it, and among these people are those who embrace it; and none stubbornly dispute Our signs except the deliberate deniers.",
    core_bn: "কুরআনের সার্বজনীন গ্রহণযোগ্যতা",
    core_en: "Universal recognition of the Quran by authentic scripture-bearers and sincere seekers",
    meta_bn: "সুস্থ বুদ্ধির মানুষ মাত্রই কুরআনের সত্যতা গ্রহণ করে; কেবল অন্ধ অহংকারই সত্যকে অস্বীকার করতে বাধ্য করে।",
    meta_en: "Unprejudiced scholars of antiquity recognize the final Book; only ideological deniers reject its data.",
    lexicon: "أَنزَلْنَا إِلَيْكَ الْكِتَابَ: We sent down to you the Book; يَجْحَدُ (yajḥadu): stubbornly rejects; الْكَافِرُونَ: disbelievers."
  },
  48: {
    bn: "আর তুমি এর পূর্বে কোনো গ্রন্থ পাঠ করোনি এবং তোমার ডান হাত দিয়ে কোনো কিতাব লিখে বা প্রতিলিপি তৈরি করোনি (লা তাখুত্ত্বুহু বি-ইয়ামীনিক - lā takhuṭṭuhū bi-yamīnik); যদি তা হতো, তবে সত্য বিনষ্টকারী সংশয়বাদীরা অবশ্যই সন্দেহ পোষণ করার সুযোগ পেত (লা-রতা-বাল মুবত্বিলূন - la-irtāba l-mubṭilūn)।",
    en: "And you never read any scripture prior to this revelation, nor did you inscribe one with your right hand; otherwise, the purveyors of falsehood would have possessed justification for doubt.",
    core_bn: "নবীর উম্মি অবস্থা ও ঐশ্বরিক বাণীর অকাট্য সত্যতা",
    core_en: "Prophet's non-literary background dismantling false claims of human fabrication",
    meta_bn: "পূর্বের কোনো শাস্ত্র বা সাহিত্য না পড়া সত্ত্বেও এমন অতুলনীয় গ্রন্থ উপস্থাপন প্রমাণ করে এটি মানবীয় রচনার ঊর্ধ্বে।",
    meta_en: "The Prophet's lack of prior scribal literacy mathematically precludes charges of plagiarized authorship.",
    lexicon: "مَا كُنتَ تَتْلُو: you did not recite; لَا تَخُطُّهُ بِيَمِينِكَ: nor inscribed it with your hand; الْمُبْطِلُونَ: falsifiers."
  },
  49: {
    bn: "বরং এই কুরআন হচ্ছে সুস্পষ্ট ও প্রামাণ্য নিদর্শনাবলী, যা যাদেরকে গভীর বিজ্ঞান ও তত্ত্বজ্ঞান দেওয়া হয়েছে তাদের অন্তরে সুরক্ষিত ও উদ্ভাসিত (ফী সুদূরি ল্লাযীনা উতুল 'ইলম - fī ṣudūri lladhīna ūtū l-'ilm); এবং সীমালঙ্ঘনকারী অত্যাচারীরা ছাড়া অন্য কেউ আমাদের নিদর্শনাবলীকে অন্ধভাবে অস্বীকার করে না।",
    en: "Rather, this Quran consists of self-evident empirical verses actively internalized within the cognitive chests of those endowed with scientific knowledge; and none deliberately reject Our signs except the unjust oppressors.",
    core_bn: "জ্ঞানীদের হৃদয়ে কুরআনের জীবন্ত সংকেত",
    core_en: "Living preservation of Quranic verses within the cognitive consciousness of true scholars",
    meta_bn: "কুরআন কেবল পাতায় মুদ্রিত বই নয়, বরং এটি জ্ঞানবান মানুষের মেধা ও হৃদয়ে স্পন্দিত এক জীবন্ত আলো।",
    meta_en: "The Quran resides dynamically within human neurology as empirical data internalized by authentic scholars.",
    lexicon: "آيَاتٌ بَيِّنَاتٌ: clear verses; فِي صُدُورِ الَّذِينَ أُوتُوا الْعِلْمَ: in the breasts of those given knowledge; الظَّالِمُونَ: the wrongdoers."
  },
  51: {
    bn: "তাদের জন্য কি এটিই যথেষ্ট অলৌকিক প্রমাণ নয় যে, আমরা তোমার প্রতি কিতাব অবতীর্ণ করেছি যা তাদের সম্মুখে নিয়মিত পঠিত ও বিশ্লেষিত হয়? নিশ্চয়ই এতে সত্যে বিশ্বাসী ও চিন্তাশীল সম্প্রদায়ের জন্য রয়েছে অপার রহমত এবং গভীর দিকনির্দেশনামূলক স্মারক (রাহমাতান ওয়া যিকরা - raḥmatan wa-dhikrā)।",
    en: "Is it not sufficient empirical proof for them that We revealed to you the Book which is continuously recited before them? Indeed, in that is an expansive mercy and cognitive reminder for a people who hold verified conviction.",
    core_bn: "কুরআন নিজেই স্বয়ংসম্পূর্ণ চিরন্তন অলৌকিক প্রমাণ",
    core_en: "The living articulated Quran as the ultimate self-sufficient evidentiary proof",
    meta_bn: "ক্ষণস্থায়ী কোনো শারীরিক অলৌকিকতার চেয়ে চিরস্থায়ী এই বুদ্ধিবৃত্তিক গ্রন্থই মানবজাতির জন্য শ্রেষ্ঠ প্রমাণ।",
    meta_en: "An intellectual, informational miracle enduring across time infinitely surpasses localized physical stunts.",
    lexicon: "أَوَلَمْ يَكْفِهِمْ: is it not sufficient for them; يُتْلَىٰ عَلَيْهِمْ: recited to them; رَحْمَةً وَذِكْرَىٰ: mercy and a reminder."
  },
  53: {
    bn: "আর তারা তোমার কাছে শাস্তির পরিণতি দ্রুত ত্বরান্বিত করার জন্য তাড়া দেয়; যদি এক সুনির্দিষ্ট সময়সীমা নির্ধারিত না থাকত (আজালুম মুসাম্মান - ajalun musamman), তবে শাস্তি ইতিমধ্যে তাদের ওপর নেমে আসত; এবং তা অবশ্যই তাদের ওপর এমন আকস্মিকভাবে এসে পড়বে যখন তারা এর সন্নিকটবর্তী হওয়া টেরই পাবে না।",
    en: "And they urge you to hasten the retribution; and were it not for an empirically appointed term, the collapse would have already overtaken them; yet it will inevitably strike them abruptly while they perceive not.",
    core_bn: "শাস্তির অবধারিত সময়সীমা ও আকস্মিক আঘাত",
    core_en: "Appointed systemic timeline delaying collapse until abrupt catastrophic manifestation",
    meta_bn: "প্রকৃতির প্রতিটি বিপর্যয়ের একটি অমোঘ টাইমলাইন বা নির্ধারিত সীমা থাকে, যা অতিক্রম করলেই আকস্মিক ধ্বংস নামে।",
    meta_en: "Systemic resilience sustains stress until the calibrated threshold is crossed, triggering sudden collapse.",
    lexicon: "يَسْتَعْجِلُونَكَ بِالْعَذَابِ: they urge you to hasten the punishment; أَجَلٌ مُّسَمًّى: an appointed term; بَغْتَةً: suddenly."
  },
  56: {
    bn: "হে আমার বিশ্বাসী বান্দারা! নিশ্চয়ই আমার সমগ্র পৃথিবী অত্যন্ত সুবিশাল ও উন্মুক্ত (ইন্না আরদ্বী ওয়াসি'আতুন - inna arḍī wāsi'ah); অতএব জুলুমের কাছে নতি স্বীকার না করে একমাত্র আমারই সার্বভৌম বিধানের আনুগত্য করো।",
    en: "O My servants who have attained conviction! Indeed, My earth is vast and open; therefore, refuse subjugation and serve solely My sovereign order.",
    core_bn: "বিশাল পৃথিবীর বুকে সত্যের পথে হিজরতের স্বাধীনতা",
    core_en: "Vastness of the earth as mandate to escape oppression and preserve sovereign devotion",
    meta_bn: "এক স্থানে অত্যাচার ও নিপীড়ন থাকলে সেখানে বন্দি না থেকে মুক্ত পৃথিবীতে হিজরত করে সত্যের সাধনা করাই নীতি।",
    meta_en: "Geographical expansiveness mandates that believers refuse to accept ethical subjugation in localized regimes.",
    lexicon: "أَرْضِي وَاسِعَةٌ: My earth is spacious; فَاعْبُدُونِ: worship/serve Me alone."
  },
  57: {
    bn: "প্রতিটি প্রাণকেই শারীরিক মৃত্যুর স্বাদ আস্বাদন করতে হবে (কুল্লু নাফসিন যা-ইক্বাতুল মাওত - kullu nafsin dhā'iqatu l-mawt); অতঃপর তোমাদের সকলকে আমাদের সমীপে চূড়ান্ত পুনরুজ্জীবনে ফিরিয়ে আনা হবে।",
    en: "Every biological soul shall taste the termination of mortal life; then unto Us will you all be returned.",
    core_bn: "প্রতিটি প্রাণের অনিবার্য মৃত্যু ও প্রত্যাবর্তন",
    core_en: "Universal biological mortality of all souls followed by metaphysical reconstitution",
    meta_bn: "জৈবিক জগতের প্রতিটি জীবের জন্য মৃত্যু একটি অনিবার্য সত্য, যা অনন্ত প্রত্যাবর্তনের সূচনা মাত্র।",
    meta_en: "Thermodynamic mortality is an invariant biological law for every conscious agent, followed by cosmic reconstitution.",
    lexicon: "كُلُّ نَفْسٍ: every soul; ذَائِقَةُ الْمَوْتِ: shall taste death; إِلَيْنَا تُرْجَعُونَ: unto Us you return."
  },
  59: {
    bn: "যারা প্রতিকূলতার মুখে অবিচল ধৈর্য ও আত্মসংযম বজায় রেখেছে (আল্লাযীনা সাবারূ - alladhīna ṣabarū) এবং সর্বাবস্থায় তাদের প্রতিপালকের ওপর পূর্ণ নির্ভরতা স্থাপন করে।",
    en: "Those who demonstrate enduring patience and place their unwavering reliance upon their Sustainer.",
    core_bn: "ধৈর্য ও পরম নির্ভরতার শক্তি",
    core_en: "Unshakable resilience and deep reliance on the universal Sustainer",
    meta_bn: "বাধা-বিপত্তির মুখে অবিচল ধৈর্য ও স্রষ্টার ওপর অটল তাওয়াক্কুলই মানুষের আত্মিক শক্তিকে অজেয় করে তোলে।",
    meta_en: "Resilience combined with metaphysical trust forms the foundational bedrock of moral triumph.",
    lexicon: "الَّذِينَ صَبَرُوا: those who persevered; يَتَوَكَّلُونَ: they place reliance."
  },
  64: {
    bn: "আর এই ক্ষণস্থায়ী পার্থিব জীবন তো সাময়িক খেল-তামাশা ও চিত্তবিনোদন ছাড়া আর কিছুই নয় (লাহউওঁ ওয়া লা'ইব - lahwun wa-la'ib); আর নিশ্চয়ই আখেরাতের চিরন্তন আবাসই হলো প্রকৃত পরিপূর্ণ জীবন্ত জীবন (লাহিয়াল হাইয়াওয়ান - la-hiya l-ḥayawān)—তারা যদি এর মহাজাগতিক বাস্তবতা গভীরভাবে জানত!",
    en: "And this worldly existence is nothing but transient distraction and play; whereas the ultimate abode of the Hereafter is indeed the authentic, fully vibrant life—if only they truly comprehended!",
    core_bn: "পার্থিব খেল-তামাশা বনাম আখেরাতের প্রকৃত জীবন",
    core_en: "Transience of worldly play versus the authentic, vibrant biological reality of the Hereafter",
    meta_bn: "পার্থিব সুখ ক্ষণস্থায়ী ড্রামার মতো; আখেরাতের জীবনই অনন্ত, বিশুদ্ধ ও প্রকৃত অস্তিত্ব (আল-হাইয়াওয়ান)।",
    meta_en: "Temporal terrestrial existence is ephemeral simulation; the transcendent future state is ultimate reality.",
    lexicon: "لَهْوٌ وَلَعِبٌ: distraction and play; الدَّارَ الْآخِرَةَ: the home of the Hereafter; الْحَيَوَانُ (al-ḥayawān): the authentic, vibrant life."
  },
  66: {
    bn: "যেন তারা তাদের প্রতি আমাদের প্রদত্ত অফুরন্ত নেয়ামতকে অকৃতজ্ঞভাবে অস্বীকার করতে পারে এবং সাময়িকভাবে ভোগ-উপভোগে মত্ত থাকতে পারে; কিন্তু তারা খুব শীঘ্রই এর বাস্তব পরিণাম জেনে নেবে!",
    en: "Let them deny with ingratitude that which We have provided them and indulge temporarily in their material pleasures; for soon they will come to know!",
    core_bn: "অকৃতজ্ঞ ভোগবাদিতার অবশ্যম্ভাবী পরিণাম",
    core_en: "Inevitable reality check awaiting ungrateful hedonistic consumers",
    meta_bn: "স্রষ্টার দানকে অস্বীকার করে কেবল ভোগে মেতে থাকা মানুষকে খুব দ্রুতই সত্যের মুখোমুখি দাঁড় করায়।",
    meta_en: "Short-term consumerist denial will inevitably crash against the unyielding wall of systemic consequences.",
    lexicon: "لِيَكْفُرُوا: that they may deny; لِيَتَمَتَّعُوا: that they may enjoy; فَسَوْفَ يَعْلَمُونَ: they will soon know."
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
console.log(`Successfully updated ${count} ayahs in Surah 29.`);

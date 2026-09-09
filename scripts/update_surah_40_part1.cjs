const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/40.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  1: {
    bn: "হা-মীম (Ḥā-Mīm); এগুলো ঐশ্বরিক জ্ঞানের সংকেতবাহী মৌলিক বর্ণমালা।",
    en: "Ha-Meem. Foundational cosmological symbols presaging profound scientific wisdom.",
    core_bn: "ঐশ্বরিক সংকেতের প্রারম্ভিক সূচনা",
    core_en: "Symbolic foundational herald preparing consciousness for cosmological revelations",
    meta_bn: "কুরআনের সূচনায় ব্যবহৃত এই বর্ণমালা মানুষের চিন্তাশক্তিকে পরম স্রষ্টার প্রজ্ঞার প্রতি আকৃষ্ট করে।",
    meta_en: "Symbolic herald preparing the cognitive mind for foundational universal truths.",
    lexicon: "حم (ḥā-mīm): disconnected foundational symbolic letters."
  },
  3: {
    bn: "যিনি পাপ ও বিচ্যুতির ক্ষমাকারী (গাফিরিয যাম্বি - ghāfiri dh-dhanb), আন্তরিক তাওবা ও অনুশোচনার কবুলকারী (ক্বাবিলিত তাওব - qābili t-tawb), অমোঘ কঠিন শাস্তিদাতা (শাদীদিল 'ইক্বাব - shadīdi l-'iqāb) এবং সীমাহীন অফুরন্ত অনুগ্রহের অধিকারী (যিত ত্বাওল - dhi ṭ-ṭawl); তিনি ছাড়া সত্যিকারের কোনো সার্বভৌম ইলাহ নেই; আর তাঁরই সান্নিধ্যে প্রত্যেকের চূড়ান্ত মহাজাগতিক প্রত্যাবর্তন (ইলাইহিল মাসীর - ilayhi l-maṣīr)।",
    en: "The Forgiver of systemic lapses, the Acceptor of sincere repentance, the Administrator of severe retributive justice, the Possessor of boundless cosmic bounty; there is no deity worthy of worship except Him; and unto Him is the ultimate thermodynamic and ontological homecoming.",
    core_bn: "স্রষ্টার ক্ষমা, সুবিচার, অপার অনুগ্রহ ও চূড়ান্ত প্রত্যাবর্তন",
    core_en: "Divine attributes balancing systemic absolution, retributive rigor, and boundless bounty under singular sovereignty",
    meta_bn: "স্রষ্টার গুণাবলীতে ক্ষমা ও শাস্তির নিখুঁত ভারসাম্য রয়েছে; ন্যায়বিচার ও দয়া মহাবিশ্ব পরিচালনার দুটি অপরিহার্য স্তম্ভ।",
    meta_en: "Cosmic governance harmonizes forgiveness and retributive feedback, anchoring systemic equilibrium under unified sovereignty.",
    lexicon: "غَافِرِ الذَّنبِ: Forgiver of sin; قَابِلِ التَّوْبِ: Acceptor of repentance; شَدِيدِ الْعِقَابِ: severe in retribution; ذِي الطَّوْلِ: Possessor of bounty; الْمَصِيرُ: the destination."
  },
  5: {
    bn: "এদের পূর্বে নূহের জাতি এবং তাদের পর বহু বিভ্রান্ত জোটবদ্ধ শক্তি সত্যের বার্তাবাহকদের অস্বীকার করেছিল; এবং প্রতিটি মানবসমাজ তাদের নিজ নিজ রাসূলের বিরুদ্ধে চক্রান্ত করেছিল তাকে বন্দি ও নির্মূল করার জন্য, এবং তারা অসার ভিত্তিহীন যুক্তির সাহায্যে বিতণ্ডায় লিপ্ত হয়েছিল যাতে তা দিয়ে সত্যকে নস্যাৎ ও বাতিল করতে পারে (লিউদ্বহিদ্বূ বিহিল হাক্বক্ব - li-yud-ḥiḍū bihi l-ḥaqq); ফলে আমি তাদের পাকড়াও করেছিলাম; অতএব লক্ষ্য করো, কেমন প্রলয়ঙ্কর ছিল আমার শাস্তি ও প্রতিবিধান (ফাকাইফা কানা 'ইক্বাব - fa-kayfa kāna 'iqāb)!",
    en: "Before them the civilization of Noah and the confederate factions after them repudiated their messengers; and every community actively conspired against their respective messenger to seize and eliminate him, contending with baseless sophistry seeking to invalidate objective truth thereby; so I seized them. Observe then how devastating was My retributive reaction!",
    core_bn: "অসার যুক্তি দিয়ে সত্য ধ্বংসের ব্যর্থ চক্রান্ত ও পতন",
    core_en: "Historical conspiracy deploying baseless sophistry to dismantle objective truth, terminating in devastating retribution",
    meta_bn: "মিথ্যা সবসময় কুযুক্তি ও অপব্যাখ্যার আশ্রয় নিয়ে বৈজ্ঞানিক ও নৈতিক সত্যকে স্তব্ধ করতে চায়; কিন্তু ইতিহাসের গতিধারায় চক্রান্তকারীরাই নিশ্চিহ্ন হয়।",
    meta_en: "Baseless sophistry deployed against empirical reality collapses under the deterministic weight of natural consequences.",
    lexicon: "لِيُدْحِضُوا بِهِ الْحَقَّ (li-yud-ḥiḍū bihi l-ḥaqq): to refute/defeat the truth with it; فَكَيْفَ كَانَ عِقَابِ: so how was My retribution."
  },
  9: {
    bn: "'এবং আপনি তাদেরকে যাবতীয় ক্ষতিকর মন্দ পরিণতি ও পাপ থেকে সুরক্ষিত রাখুন (ওয়া ক্বিহিমুস সায়্যি'আত - wa qihimu s-sayyi'āt); আর আজকের এই চূড়ান্ত দিনে আপনি যাকে যাবতীয় অনিষ্ট থেকে রক্ষা করলেন, তাকে তো আপনি নিশ্চিত অনুগ্রহে ধন্য করলেন; আর এটাই তো হলো পরম মহাসাফল্য (যালিকাল ফাওযুল 'আজ়ীম - dhālika l-fawzu l-'aẓīm)।'",
    en: "'And protect them from all destructive systemic corruptions and negative consequences; and whomever You shield from corruptions on that Day—You have certainly bestowed cosmic grace upon him; and that is indeed the supreme triumph!'",
    core_bn: "অনিষ্ট থেকে সুরক্ষা এবং পরম মহাসাফল্য",
    core_en: "Angelic intercession requesting comprehensive protection from entropy, realizing the supreme cosmic triumph",
    meta_bn: "মহাপ্রলয়ের দিনে কৃতকর্মের কুফল ও পাপের বিষক্রিয়া থেকে রক্ষা পাওয়া একজন মানুষের জীবনের সবচেয়ে বড় সার্থকতা।",
    meta_en: "Shielding human agency from the accumulated entropy of past errors constitutes the ultimate realization of cosmic salvation.",
    lexicon: "وَقِهِمُ السَّيِّئَاتِ (wa qihimu s-sayyi'āt): and protect them from evils; الْفَوْزُ الْعَظِيمُ: the supreme success/triumph."
  },
  11: {
    bn: "তারা নিদারুণ আর্তনাদ করে বলবে: 'হে আমাদের প্রতিপালক! আপনি আমাদের দুইবার নির্জীব ও মৃতাবস্থায় রেখেছেন (আমাত-তানাস নাতাইনি - amat-tanā thnatayn) এবং দুইবার আমাদের জীবন দান করেছেন (ওয়া আহইয়াইতানাস নাতাইন - wa-aḥyaytanā thnatayn); এখন আমরা আমাদের অতীত অপরাধ ও বিচ্যুতি অকপটে স্বীকার করছি; তবে কি এখান থেকে বের হওয়ার কোনো নিষ্কৃতির পথ বা উপায় আছে (ফা-হাল ইলা খুরূজিম মিন সাবীল - fa-hal ilā khurūjim min sabīl)?'",
    en: "They will plead in existential agony: 'Our Sustainer! You caused us to experience non-living death twice and granted us biological life twice; we fully confess our historical transgressions; is there then any vector of escape from this state?'",
    core_bn: "দুইবার মৃত্যু ও দুইবার জীবনের বৈজ্ঞানিক বাস্তবতা ও মুক্তি প্রার্থনা",
    core_en: "The dual-cycle of mortality and life: inanimate pre-conception state, biological life, mortal demise, and resurrection",
    meta_bn: "মানুষ সৃষ্টির পূর্বে ছিল জড় খনিজ উপাদানের নির্জীব অবস্থা (প্রথম মৃত্যু), তারপর জন্ম নিয়ে জীবিত হওয়া, পরবর্তীতে শারীরিক মৃত্যু (দ্বিতীয় মৃত্যু) এবং শেষে আখেরাতে পুনরুত্থান—কুরআনের এই চক্র নিখুঁত জীববিজ্ঞানের সাথে সঙ্গতিপূর্ণ।",
    meta_en: "Cosmic thermodynamic cycle: inanimate mineral state pre-fertilization (first death), biological life, somatic demise (second death), and informational reconstitution.",
    lexicon: "أَمَتَّنَا اثْنَتَيْنِ: You caused us to die twice; أَحْيَيْتَنَا اثْنَتَيْنِ: You gave us life twice; خُرُوجٍ مِّن سَبِيلٍ: any way of exit."
  },
  15: {
    bn: "তিনি সর্বোচ্চ মর্যাদাপূর্ণ সার্বভৌম স্তরের অধিকারী (রাফী'উদ দারাজাত - rafī'u d-darajāt), সমগ্র মহাজাগতিক কর্তৃত্ব ও আরশের একক অধিপতি (যুল 'আরশ - dhu l-'arsh); তিনি তাঁর বান্দাদের মধ্য থেকে যার প্রতি ইচ্ছা নিজ নির্দেশে বিশেষ ওহী ও আধ্যাত্মিক রূহ সঞ্চারিত করেন (ইউলিক্বর রূহা মিন আমরিহী - yulqi r-rūḥa min amrih), যাতে সে সমগ্র মানবজাতিকে চূড়ান্ত মহা সাক্ষাতের দিবস (ইয়াওমাত তালাক্ব - yawma t-talāq) সম্পর্কে সতর্ক করতে পারে।",
    en: "He is the Possessor of the most exalted cosmological ranks, Sovereign of the Supreme Throne; He projects the divine revelation and spirit by His sovereign mandate upon whomever He wills among His servants, to alert humanity of the Day of Mutual Cosmic Encounter.",
    core_bn: "আরশের অধিপতি, ওহীর সঞ্চার এবং মহা সাক্ষাত দিবসের সতর্কতা",
    core_en: "Sovereign of the Supreme Throne transmitting transcendent revelatory telemetry (Rūḥ) to alert conscious agents to the Day of Encounter",
    meta_bn: "ওহীর জ্ঞানকে 'রূহ' বা প্রাণশক্তি বলা হয়েছে, কারণ যেমন শরীর রূহ ছাড়া মৃত, তেমনি জ্ঞান ছাড়া মানুষের আত্মা সম্পূর্ণ প্রাণহীন।",
    meta_en: "Divine telemetry acts as high-order informational entropy reduction (Rūḥ), awakening dormant human sapience before terminal intersection.",
    lexicon: "رَفِيعُ الدَّرَجَاتِ (rafī'u d-darajāt): Exalted in ranks; ذُو الْعَرْشِ: Owner of the Throne; يُلْقِي الرُّوحَ: He projects the Spirit/revelation; يَوْمَ التَّلَاقِ (yawma t-talāq): Day of Meeting."
  },
  18: {
    bn: "এবং তুমি তাদেরকে সেই অতি নিকটবর্তী ও আসন্ন মহাপ্রলয়ের দিবস সম্পর্কে সতর্ক করে দাও (ইয়াওমাল আযিফাহ - yawma l-āzifah), যখন ভীতি ও আতঙ্কে মানুষের প্রাণ কণ্ঠনালী পর্যন্ত এসে আটকে যাবে (ইযিল ক্বুলূবু লাদাল হানাজির - idhi l-qulūbu lada l-ḥanājir) এবং তারা নিদারুণ দুঃখে বাকরুদ্ধ হয়ে পড়বে (কাযিমীন - kāẓimīn); সীমালঙ্ঘনকারী অত্যাচারীদের জন্য সেদিন কোনো ঘনিষ্ঠ পরম বন্ধু থাকবে না (মা লিজ-দ্বালিমীনা মিন হামীম - mā li-ẓ-ẓālimīna min ḥamīm), আর না থাকবে এমন কোনো সুপারিশকারী যার কথা গ্রহণ করা হবে।",
    en: "And warn them of the imminent, rapidly approaching Day of Crisis, when hearts will rise in choking terror to the throats, suppressing agonizing panic; for the systemic transgressors there will be zero devoted friend, nor any mediator whose intervention could be accepted.",
    core_bn: "আসন্ন মহাপ্রলয়ের তীব্র আতঙ্ক ও সাহায্যকারীর শূন্যতা",
    core_en: "Psychophysiological terror of the imminent checkpoint: visceral panic rising to the throat and total absence of sympathetic allies",
    meta_bn: "চরম ভীতি ও স্ট্রেসের সময় মানুষের হৃদস্পন্দন ও শ্বাসকষ্ট গলায় আটকে যাওয়ার মতো শারীরবৃত্তীয় অনুভূতি তৈরি করে; কেয়ামতের আতঙ্ক মানুষের ইন্দ্রিয়কে অবশ করে দেবে।",
    meta_en: "Extreme sympathetic nervous system arousal under terminal existential shock causes acute laryngospasm and total social isolation.",
    lexicon: "يَوْمَ الْآزِفَةِ (yawma l-āzifah): the Day of approaching catastrophe; لَدَى الْحَنَاجِرِ: at the throats; كَاظِمِينَ: suppressing distress; حَمِيمٍ: intimate friend."
  },
  23: {
    bn: "আর আমরা অবশ্যই মূসাকে আমাদের অকাট্য বৈজ্ঞানিক নিদর্শনাবলী (বি-আয়াতিনা - bi-āyātinā) এবং এক সুস্পষ্ট প্রামাণ্য কর্তৃত্ব ও সনদসহ প্রেরণ করেছিলাম (ওয়া সুলত্বানিম মুবীন - wa sulṭānim mubīn),",
    en: "And We certainly dispatched Moses with Our empirical signs and a manifest, undeniable authority of proof,",
    core_bn: "প্রামাণ্য নিদর্শন ও সুস্পষ্ট কর্তৃত্বসহ মূসার প্রেরণ",
    core_en: "Deployment of Moses equipped with verified empirical signs and undeniable statutory proof",
    meta_bn: "সত্য প্রতিষ্ঠার জন্য কেবল বক্তব্য নয়, বরং বাস্তব প্রমাণ ও অকাট্য আইনি কর্তৃত্ব প্রদর্শন করা আবশ্যক।",
    meta_en: "Empirical signs coupled with statutory authority (sultanun mubin) establish indisputable verification against imperial dogma.",
    lexicon: "بِآيَاتِنَا: with Our signs; سُلْطَانٍ مُّبِينٍ (sulṭānin mubīnin): a manifest authority/proof."
  },
  24: {
    bn: "স্বৈরাচারী ফেরাউন, তার প্রধানমন্ত্রী হামান এবং ধনাঢ্য শোষক কারূনের প্রতি; কিন্তু তারা অন্ধ অহংকারে বলল: 'সে তো এক জাদুকর এবং চরম মিথ্যাবাদী (সাহিরুন কাযযাব - sāḥirun kadhdhāb)!'",
    en: "Unto Pharaoh, Haman, and Qarun; but they scoffed that he was a deceptive sorcerer and a consummate liar!",
    core_bn: "ক্ষমতা, আমলাতন্ত্র ও পুঁজির যৌথ প্রতিরোধ",
    core_en: "Tripartite oligarchic alliance: political dictatorship (Pharaoh), administrative bureaucracy (Haman), and predatory capital (Qarun)",
    meta_bn: "ইতিহাসে স্বৈরাচারী রাষ্ট্রনায়ক (ফেরাউন), সুবিধাবাদী আমলা (হামান) এবং লোভী পুঁজিবাদী (কারুন) সবসময় সত্য ও সাম্যের বিরুদ্ধে একজোট হয়ে সংস্কারকদের মিথ্যাবাদী আখ্যা দেয়।",
    meta_en: "The historic tripartite nexus of tyranny—authoritarian state, complicit technocracy, and monopoly capital—mobilizes slander against egalitarian reform.",
    lexicon: "فِرْعَوْنَ وَهَامَانَ وَقَارُونَ: Pharaoh, Haman, and Qarun; سَاحِرٌ كَذَّابٌ (sāḥirun kadhdhāb): a sorcerer, liar."
  },
  26: {
    bn: "ফেরাউন ক্ষোভে উন্মত্ত হয়ে বলল: 'আমাকে ছেড়ে দাও, আমি মূসাকে হত্যা করি এবং সে যেন তার প্রতিপালককে ডাকে! নিশ্চয়ই আমি আশঙ্কা করছি যে, সে তোমাদের প্রচলিত জীবনব্যবস্থা ও ধর্মকে সম্পূর্ণ পাল্টে দেবে (আইঁ ইউবাদ্দিলা দীনাকুম - ay yubaddila dīnakum) অথবা দেশে মহাবিপর্যয় ও অরাজকতা ছড়িয়ে দেবে (আইঁ ইউযহিরা ফিল আরদ্বিল ফাসাদ - ay yudh-hira fī l-arḍi l-fasād)।'",
    en: "Pharaoh arrogantly proclaimed: 'Leave me to execute Moses, and let him call upon his Sustainer! Indeed, I dread that he will radically subvert your established socio-political order, or cause systemic discord and corruption to erupt across the land!'",
    core_bn: "স্বৈরাচারের মিথ্যা অজুহাত ও সংস্কারককে সন্ত্রাসী বানানোর অপচেষ্টা",
    core_en: "Authoritarian projection: despots falsely accusing reformers of subverting civilizational stability and causing societal chaos",
    meta_bn: "অত্যাচারী শাসকরা সবসময় নিজেদের শোষণ বজায় রাখতে সংস্কারকদের রাষ্ট্রবিরোধী ও সন্ত্রাসী হিসেবে চিত্রিত করে হত্যা করার অজুহাত খোঁজে।",
    meta_en: "Totalitarian regimes deploy cognitive inversion, projecting their own systemic corruption onto reforming truth-bearers.",
    lexicon: "ذَرُونِي أَقْتُلْ مُوسَىٰ: leave me that I kill Moses; يُبَدِّلَ دِينَكُمْ: alter your religion/system; يُظْهِرَ فِي الْأَرْضِ الْفَسَادَ: cause corruption in the land."
  },
  27: {
    bn: "মূসা শান্ত ও দৃঢ় চিত্তে বলল: 'নিশ্চয়ই আমি আমার প্রতিপালক এবং তোমাদেরও প্রতিপালকের কাছে আশ্রয় প্রার্থনা করছি সেই সমস্ত দাম্ভিক অহংকারীদের থেকে (মিন কুল্লি মুতাকাব্বির - min kulli mutakabbir), যারা চূড়ান্ত হিসাব-নিকাশের দিবসে বিশ্বাস রাখে না (লা ইউ'মিনু বি-ইয়াওমিল হিসাব - lā yu'minu bi-yawmi l-ḥisāb)।'",
    en: "Moses serenely responded: 'Indeed, I have sought fortress refuge in my Sustainer and your Sustainer from every arrogant despot who refuses to believe in the Day of Reckoning.'",
    core_bn: "হিসাব দিবসে অবিশ্বাসী অহংকারীদের বিরুদ্ধে ঐশ্বরিক আশ্রয়",
    core_en: "Cognitive boundary defense: anchoring security in the universal Sustainer against despots lacking belief in accountability",
    meta_bn: "যে ব্যক্তি আখেরাতে বিশ্বাস করে না সে স্বেচ্ছাচারী ও বেপরোয়া হতে ভয় পায় না; এমন হিংস্র শক্তি থেকে একমাত্র স্রষ্টাই রক্ষা করতে পারেন।",
    meta_en: "Absence of belief in terminal accountability unlocks unrestrained sociopathy in rulers; alignment with foundational truth provides asymmetric psychological defense.",
    lexicon: "إِنِّي عُذْتُ بِرَبِّي: I seek refuge in my Lord; كُلِّ مُتَكَبِّرٍ: every arrogant one; يَوْمِ الْحِسَابِ: Day of Account."
  },
  30: {
    bn: "এবং ফেরাউনের বংশের সেই সচেতন বিশ্বাসী ব্যক্তি বলল: 'হে আমার সম্প্রদায়! আমি নিশ্চিতভাবে তোমাদের ওপর প্রাচীন সত্যদ্রোহী জোটবদ্ধ শক্তিগুলোর সেই ধ্বংসাত্মক দিনের মতো এক মহা বিপর্যয়ের আশঙ্কা করছি (মিছলা ইয়াওমিল আহযাব - mithla yawmi l-aḥzāb),'",
    en: "And the enlightened believer from Pharaoh's clan warned: 'O my community! Indeed, I dread for you a catastrophe identical to the Day of collapse that befell the ancient confederate factions,'",
    core_bn: "অতীতের ঐতিহাসিক পতন থেকে স্বজাতিকে সতর্ক করা",
    core_en: "A couragous insider deploying macro-historical precedent to alert his society to impending structural collapse",
    meta_bn: "ইতিহাসের পুনরাবৃত্তি ঘটে যখন কোনো সমাজ অতীতের জাতিগুলোর মতো একই ধরনের উদ্ধত ভুল বারবার করতে থাকে।",
    meta_en: "Historical sociology demonstrates that societies repeating past governance failures inevitably suffer identical macroscopic ruin.",
    lexicon: "وَقَالَ الَّذِي آمَنَ: and he who believed said; مِثْلَ يَوْمِ الْأَحْزَابِ (mithla yawmi l-aḥzāb): like the day of the confederates."
  },
  32: {
    bn: "'এবং হে আমার প্রিয় সম্প্রদায়! নিশ্চয়ই আমি তোমাদের জন্য সেই চূড়ান্ত মহাদিবসের মহা আহ্বানের ব্যাপারে গভীর আশঙ্কা করছি (ইয়াওমাত তানাদ - yawma t-tanād),'",
    en: "'And O my community! Indeed, I dread for you the catastrophic Day of Universal Mutual Summoning and frantic distress,'",
    core_bn: "পারস্পরিক ডাকাডাকি ও আতঙ্কের দিনের সতর্কতা",
    core_en: "Alerting the populace to the Day of Mutual Calling (Yawm at-Tanad), where panic drives frantic, futile communications",
    meta_bn: "কেয়ামতের দিন মানুষ ভয়ে একে অপরকে চিৎকার করে ডাকবে, কিন্তু কেউ কারো সাহায্যে এগিয়ে আসার সামর্থ্য রাখবে না।",
    meta_en: "Total breakdown of social cohesion: frantic distributed distress signals fail as every individual node faces terminal isolation.",
    lexicon: "يَوْمَ التَّنَادِ (yawma t-tanād): Day of mutual calling/summoning."
  },
  36: {
    bn: "এবং ফেরাউন অহংকারভরে নির্দেশ দিল: 'হে হামান! আমার জন্য এক সুউচ্চ আকাশচুম্বী টাওয়ার বা মানমন্দির নির্মাণ করো (ইবনি লী সারহান - ibni lī ṣarḥā), যাতে আমি মহাকাশ ও আকাশমণ্ডলের রহস্যময় প্রবেশদ্বারে পৌঁছাতে পারি (লা'আল্লী আব্লুগুল আসবাব - la'allī ablughu l-asbāb),'",
    en: "And Pharaoh commanded in hubris: 'O Haman! Construct for me a colossal elevated tower, so that I may reach the celestial vectors and pathways of the cosmos,'",
    core_bn: "ফেরাউনের আকাশচুম্বী টাওয়ার ও মহাকাশে আরোহণের অন্ধ অহমিকা",
    core_en: "Pharaoh's megalomaniacal engineering mandate: erecting a colossal terrestrial tower attempting to access astronomical coordinates",
    meta_bn: "স্বৈরাচারী শাসক ভেবেছিল ইট ও পাথরের সুউচ্চ পিরামিড বা টাওয়ার তৈরি করে সে মহাকাশ ও স্রষ্টার সন্ধান পেয়ে যাবে—এটি তার বৈজ্ঞানিক অজ্ঞতার চরম বহিঃপ্রকাশ।",
    meta_en: "Megalomania conflating terrestrial civil engineering with cosmological transit, revealing profound ignorance of astrophysics.",
    lexicon: "ابْنِ لِي صَرْحًا (ibni lī ṣarḥan): build for me a tower/palace; أَسْبَابَ السَّمَاوَاتِ (asbāba s-samāwāt): the ways/vectors of the heavens."
  },
  38: {
    bn: "এবং সেই সত্যেVerified বিশ্বাসী ব্যক্তি দৃঢ়কণ্ঠে বলল: 'হে আমার সম্প্রদায়! তোমরা আমার যুক্তিপূর্ণ পথনির্দেশনা অনুসরণ করো; আমি তোমাদের সঠিক ভারসাম্য ও সুদৃঢ় প্রজ্ঞার পথে পরিচালিত করব (আহদিকুম সাবীলার রাশাদ - ahdīkum sabīla r-rashād)।'",
    en: "And the conscious believer pleaded: 'O my community! Follow my verified counsel; I will guide you along the trajectory of rational rectification and systemic righteousness.'",
    core_bn: "প্রজ্ঞা ও যৌক্তিক ভারসাম্যের পথে চলার আহ্বান",
    core_en: "Urgent plea from the enlightened insider offering guidance along the trajectory of rational systemic rectification",
    meta_bn: "আবেগের বশে ধ্বংসের দিকে না গিয়ে বিজ্ঞ ও দূরদর্শীদের পরামর্শ শুনে সঠিক পথে ফিরে আসাই একটি সমাজের অস্তিত্ব রক্ষার উপায়।",
    meta_en: "Strategic intervention: advocating optimal epistemic course-correction away from totalitarian ruin toward rational equilibrium.",
    lexicon: "اتَّبِعُونِ: follow me; أَهْدِكُمْ سَبِيلَ الرَّشَادِ (sabīla r-rashād): I will guide you to the path of right guidance/rectification."
  },
  39: {
    bn: "'হে আমার সম্প্রদায়! এই পার্থিব জৈবিক জীবন তো কেবল এক ক্ষণস্থায়ী উপভোগের সামগ্রী মাত্র (মাতা'উন - matā'); আর নিশ্চয়ই পরকালই হচ্ছে চিরস্থায়ী, সুদৃঢ় ও প্রকৃত নিরাপদ আবাসস্থল (দারুল ক্বারার - dāru l-qarār)।'",
    en: "'O my community! This transient worldly life is nothing other than a temporary utility for survival; and indeed, the Hereafter alone is the permanent, unshakeable Abode of ultimate stability!'",
    core_bn: "পার্থিব ক্ষণস্থায়িত্ব বনাম পরকালের চিরস্থায়ী স্থায়িত্ব",
    core_en: "Thermodynamic and existential reality: transient utility of worldly biology contrasted with the absolute stability of the Hereafter",
    meta_bn: "পৃথিবীর সম্পদ মানুষের চলার পথের ক্ষণিক উপকরণ মাত্র; চিরন্তন স্থায়িত্ব একমাত্র আখেরাতের জগতেই বিরাজমান।",
    meta_en: "Phase differentiation: mortal biology represents a transient low-stability state, whereas post-probationary existence constitutes the permanent equilibrium basin.",
    lexicon: "مَتَاعٌ (matā'un): temporary utility/enjoyment; دَارُ الْقَرَارِ (dāru l-qarār): the home of stability/permanence."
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
console.log(`Successfully updated ${count} ayahs in Surah 40 (Part 1).`);

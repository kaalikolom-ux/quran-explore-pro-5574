const fs = require('fs');
const path = require('path');

const surahPath = path.join(__dirname, '../public/data/quran/surahs/24.json');
const surah = JSON.parse(fs.readFileSync(surahPath, 'utf8'));

const updates = {
  1: {
    modern_translation_bn: "এটি একটি মৌলিক অধ্যায় ও বিধানসমগ্র (সূরাহ - Sūrah), যা আমি নাজিল করেছি এবং এর বিধানাবলীকে অলঙ্ঘনীয় অবশ্যপালনীয় (ফারাদ্-নাহা - Faradnāhā) করেছি; আর এর মধ্যে সুস্পষ্ট প্রামাণিক নিদর্শনাবলী ও নীতিমালা (আয়াতিন বায়্যিনাত - Āyātin Bayyināt) অবতীর্ণ করেছি যাতে তোমরা গভীর অনুধাবন ও আত্মসচেতনতা (তাযাক্কারূন - Tadhakkarūn) অর্জন করতে পার।",
    modern_translation_en: "This is a profound chapter (Surah) which We have systematically revealed and ordained as mandatory law, and We have descended within it perspicuous evidentiary verses so that you may engage in conscious cognitive reflection.",
    core_meaning_bn: "সুনির্দিষ্ট ঐশী অনুশাসন ও সুস্পষ্ট নীতিমালার বিধান",
    core_meaning_en: "Codified statutory legislation and lucid evidentiary verses",
    meta_bn: "সামাজিক শৃঙ্খলা ও নৈতিক অনুশাসন",
    meta_en: "Socio-legal framework and ethical consciousness",
    lexicon_modern_notes: "faradnāhā: made legally binding and obligatory; bayyināt: evidentially clear and axiomatic; tadhakkarūna: engage in conscious cognitive remembrance."
  },
  3: {
    modern_translation_bn: "ব্যভিচারী যৌন-উচ্ছৃঙ্খল পুরুষ (আয-যানী - Az-Zānī) কেবল কোনো ব্যভিচারিণী নারী অথবা মুশরিক নারীকে ছাড়া বিবাহ করে না; এবং কোনো ব্যভিচারিণী নারী—তাকে কোনো ব্যভিচারী পুরুষ কিংবা মুশরিক পুরুষ ছাড়া বিবাহ করে না; আর সচেতন বিশ্বাসীদের (আল-মু'মিনীন - Al-Mu'minīn) জন্য এই জাতীয় অসংযত সম্পর্ককে সম্পূর্ণরূপে নিষিদ্ধ (হুররিমা - Hurrima) করা হয়েছে।",
    modern_translation_en: "The unchaste, promiscuous male contracts marital union with none except a promiscuous female or a polytheist female; and the unchaste female—none marries her except a promiscuous male or a polytheist male; and such alliances are strictly prohibited to the conscious believers (Al-Mu'minūn).",
    core_meaning_bn: "চারিত্রিক সমযোজ্যতা ও ব্যভিচারীদের সাথে বৈবাহিক নিষেধাজ্ঞা",
    core_meaning_en: "Behavioral compatibility and prohibition of marital alliance with unchaste entities",
    meta_bn: "জৈবিক-সামাজিক বিশুদ্ধতা ও পারিবারিক সুরক্ষা",
    meta_en: "Psychosocial purity, behavioral sorting, and domestic integrity",
    lexicon_modern_notes: "al-zānī: promiscuous/sexually corrupt transgressor; hurrima: legally and ethically prohibited; mu'minīna: conscious, faithful entities."
  },
  4: {
    modern_translation_bn: "এবং যারা সুরক্ষিত সচ্চরিত্র নারীদের (আল-মুহসানাত - Al-Muhsanāt) প্রতি অপবাদ আরোপ করে, অতঃপর চারজন প্রত্যক্ষদর্শী সাক্ষী (আরবা'আতি শুহাদা - Arba'ati Shuhadā') উপস্থিত করতে পারে না, তাদেরকে আশিটি বেত্রাঘাত (সামানীনা জালদাহ - Thamānīna Jaldah) কার্যকর কর এবং তাদের কোনো সাক্ষ্য ভবিষ্যতে কখনো গ্রহণ করবে না; আর তারাই হলো মূলত সামাজিক নীতিভ্রষ্ট ও সীমালঙ্ঘনকারী (আল-ফাসিকূন - Al-Fāsiqūn)।",
    modern_translation_en: "And those who launch defamatory accusations against protected chaste women without producing four empirical eyewitnesses—administer to them eighty stripes and permanently disqualify their judicial testimony; for it is they who are the rebellious deviants (Al-Fāsiqūn).",
    core_meaning_bn: "সতী নারীর প্রতি ভিত্তিহীন অপবাদের কঠোর শাস্তি ও সাক্ষ্য বাতিলের আইনি বিধান",
    core_meaning_en: "Stringent evidentiary threshold (four eyewitnesses) and perpetual perjury penalties against defamation",
    meta_bn: "মানহানি রোধ, সামাজিক মর্যাদা রক্ষা ও আইনি সুরক্ষাবলয়",
    meta_en: "Anti-defamation jurisprudence, character protection, and evidentiary integrity",
    lexicon_modern_notes: "al-muḥṣanāt: socially protected, chaste, fortified women; arba'ati shuhadā': four rigorous empirical eyewitnesses; jāldah: stripes/lashes; fāsiqūna: systemic moral deviants."
  },
  11: {
    modern_translation_bn: "নিশ্চয় যারা এই চরম মিথ্যা অপবাদ ও প্রোপাগান্ডা (আল-ইফক - Al-Ifk) ছড়াতে এসেছে, তারা তোমাদেরই অন্তর্গত একটি গোষ্ঠী; তোমরা একে নিজেদের জন্য ক্ষতিকর মনে করো না, বরং এটি তোমাদের সামাজিক রোগ উন্মোচন ও আত্মশুদ্ধির জন্য কল্যাণকর; তাদের মধ্যকার প্রত্যেক ব্যক্তির জন্য রয়েছে ততটুকু প্রতিফল যতটুকু পাপ সে অর্জন করেছে; আর তাদের মধ্যে যে এই চক্রান্তের প্রধান ভূমিকা ও নেতৃত্ব (তাওয়াল্লা কিবরাহ - Tawallā Kibrahu) গ্রহণ করেছে, তার জন্য রয়েছে এক মহা শাস্তি।",
    modern_translation_en: "Indeed, those who orchestrated this slanderous fabrication (Al-Ifk) are an organized faction from among you. Deem it not an absolute detriment for you; rather, it serves as a transformative benefit. Unto each person among them is the exact culpability of the offense he earned; and whoever among them orchestrated the masterminding of this conspiracy shall incur a tremendous penalty.",
    core_meaning_bn: "সংগঠিত অপবাদ ও তথ্যসন্ত্রাসের প্রতিরোধ এবং ষড়যন্ত্রকারীদের শাস্তি",
    core_meaning_en: "Systemic disinformation campaigns (Al-Ifk), collective accountability, and chief conspirator's doom",
    meta_bn: "তথ্য সন্ত্রাস, মিথ্যাচার ও সমাজের মনস্তাত্ত্বিক প্রতিরোধ",
    meta_en: "Information warfare, psychological resilience, and legal retribution",
    lexicon_modern_notes: "al-ifk: orchestrated slanderous disinformation; 'uṣbatun: coordinated partisan syndicate; tawallā kibrahu: spearheaded/masterminded its magnitude."
  },
  12: {
    modern_translation_bn: "তোমরা যখন প্রথম এটি শুনলে, তখন কেন বিশ্বাসী পুরুষ (আল-মু'মিনূন - Al-Mu'minūn) ও বিশ্বাসী নারীরা (আল-মু'মিনাত - Al-Mu'mināt) তাদের নিজেদের সমাজের মানুষদের সম্পর্কে ইতিবাচক ও কল্যাণকর ধারণা পোষণ করল না এবং দৃপ্তকণ্ঠে বলল না, 'এটি তো এক প্রকাশ্য ও সুস্পষ্ট জঘন্য অপবাদ (ইফকুন মুবীন - Ifkun Mubīn)'?",
    modern_translation_en: "Why, when you initially heard it, did not the believing men and believing women formulate noble presumptions concerning their own brethren and declare categorically: 'This is a manifest and malicious slander'?",
    core_meaning_bn: "গুজব শোনার সাথে সাথে ইতিবাচক ধারণা ও তাৎক্ষণিক প্রত্যাখ্যানের নির্দেশ",
    core_meaning_en: "Presumption of innocence, empathetic trust, and immediate rejection of unverified rumors",
    meta_bn: "সামাজিক মনস্তত্ত্ব, নৈতিক সংহতি ও তথ্যের যাচাইবাছাই",
    meta_en: "Presumption of innocence, epistemic skepticism, and collective social solidarity",
    lexicon_modern_notes: "ẓanna: formulated cognitive presumption; if'kun mubīnun: blatantly evident slanderous falsehood."
  },
  23: {
    modern_translation_bn: "নিশ্চয় যারা নির্দোষ-সরলমনা, সুরক্ষিত সচ্চরিত্রা মুমিন নারীদের (আল-মুহসানাতিল গাফিলাতিল মু'মিনাত - Al-Muhsanātil-Ghāfilātil-Mu'mināt) প্রতি ব্যভিচারের অপবাদ আরোপ করে, তারা পার্থিব জীবনে এবং পরকালেও অভিশপ্ত ও বহিষ্কৃত (লু'ইনূ - Lu'inū); আর তাদের জন্য রয়েছে এক মহা শাস্তি।",
    modern_translation_en: "Indeed, those who cast defamatory allegations against unmindful, chaste, believing women are ostracized and cursed both in this terrestrial existence and in the Hereafter; and for them is an immense corrective retribution.",
    core_meaning_bn: "নিরপরাধ সতী নারীদের সম্মানহানির বৈশ্বিক ও পরকালীন ভয়াবহ অভিশাপ",
    core_meaning_en: "Severe curse and cosmic condemnation for slandering naive, chaste believing women",
    meta_bn: "অসচেতন নারীর সামাজিক সুরক্ষা ও মানহানির নিষেধাজ্ঞা",
    meta_en: "Psychological and social sanctity of naive and uncorrupted women",
    lexicon_modern_notes: "al-ghāfilāti: unsuspecting, innocent of malice/artifice; al-muḥṣanāti: fortified chaste women; lu'inū: alienated/condemned from universal divine grace."
  },
  24: {
    modern_translation_bn: "যেদিন তাদের বিরুদ্ধে স্বয়ং তাদের জিহ্বা, তাদের হস্তসমূহ এবং তাদের চরণযুগল তাদের কৃতকর্মের নির্ভুল সাক্ষ্য (তাশহাদু - Tashhadu) প্রদান করবে।",
    modern_translation_en: "On the Day when their own tongues, their hands, and their feet will testify empirically against them concerning all the actions they used to execute.",
    core_meaning_bn: "দেহের অঙ্গপ্রত্যঙ্গের জৈব-স্মৃতি ও চূড়ান্ত সাক্ষ্যদান",
    core_meaning_en: "Biological and physiological somatosensory testimony of limbs against self",
    meta_bn: "শারীরিক সাক্ষ্য ও অপরাধের অভ্রান্ত অখণ্ড জৈবিক প্রমাণ",
    meta_en: "Cellular and somatic memory encoding human actions",
    lexicon_modern_notes: "tashhadu: provide biological and empirical evidence; alsinatuhum: vocal organs; aydīhim wa-arjuluhum: peripheral limbs."
  },
  26: {
    modern_translation_bn: "কলুষিত চরিত্রহীনা নারীরা কলুষিত চরিত্রহীন পুরুষদের জন্য এবং কলুষিত চরিত্রহীন পুরুষরা কলুষিত নারীদের জন্য উপযুক্ত; পক্ষান্তরে বিশুদ্ধ ও রুচিশীল সচ্চরিত্র নারীরা বিশুদ্ধ সচ্চরিত্র পুরুষদের জন্য এবং বিশুদ্ধ সচ্চরিত্র পুরুষরা বিশুদ্ধ নারীদের জন্য উপযুক্ত; এরা অপবাদকারীদের মনগড়া রটনা থেকে সম্পূর্ণ নির্দোষ ও মুক্ত (মুবাররা'ঊন - Mubarra'ūn); তাদের জন্য রয়েছে ক্ষমা ও সুরক্ষামূলক মার্জনা এবং পরম সম্মানজনক জীবনোপকরণ (রিযকুন কারীম - Rizqun Karīm)।",
    modern_translation_en: "Corrupt and impure females are attuned to corrupt males, and corrupt males are attuned to corrupt females; whereas wholesome, pure females are attuned to wholesome males, and wholesome males are attuned to wholesome females. These virtuous individuals are completely exonerated from what slanderers allege; for them is restorative pardon and an honorable, dignified provision.",
    core_meaning_bn: "চারিত্রিক সমধর্মিতা ও বিশুদ্ধতার প্রাকৃতিক আইন এবং সচ্চরিত্রদের মর্যাদা",
    core_meaning_en: "Ethological sorting principle: affinity between corrupt and pure dispositions",
    meta_bn: "সামাজিক আকর্ষণ, স্বভাবজাত মিল ও চারিত্রিক ভারসাম্য",
    meta_en: "Ethical affinity, biological-behavioral assortative pairing, and social vindication",
    lexicon_modern_notes: "al-khabīthātu: corrupt/malignant entities; al-ṭayyibātu: wholesome, chemically and morally pure entities; mubarra'ūna: completely exonerated/cleared."
  },
  27: {
    modern_translation_bn: "হে সচেতন বিশ্বাসীগণ! তোমরা নিজেদের গৃহ ব্যতীত অন্যের গৃহে প্রবেশ করো না যে পর্যন্ত না তোমরা গৃহবাসীর অনুমতি ও সখ্যতা অনুভব করো (তাস্তা'নিসূ - Tasta'nisū) এবং তাদের পরিবারবর্গের প্রতি শান্তিময় অভিবাদন (তুসাল্লিমূ - Tusallimū) জ্ঞাপন করো; এটাই তোমাদের জন্য সর্বাপেক্ষা কল্যাণকর আচরণ, যাতে তোমরা সচেতন শিষ্টাচার উপলব্ধি করতে পার।",
    modern_translation_en: "O you who attain conscious conviction! Do not enter residential spaces other than your own homes until you ascertain welcoming consent (Tasta'nisū) and extend peaceful salutations (Salam) to their occupants. That is optimal for your social harmony, so that you may integrate mindful etiquette.",
    core_meaning_bn: "ব্যক্তিগত গোপনীয়তার অধিকার এবং গৃহে প্রবেশের পূর্বশর্ত হিসেবে অনুমতি ও সালাম",
    core_meaning_en: "Sanctity of residential privacy, consent protocols, and peaceful greeting",
    meta_bn: "পারিবারিক প্রাইভেসির সুরক্ষা ও সামাজিক শিষ্টাচার",
    meta_en: "Domestic privacy, psychological boundaries, and social etiquette",
    lexicon_modern_notes: "tasta'nisū: seek affectionate permission and confirm mutual readiness; tusallimū: transmit greetings of peace; buyūtan: residential domains."
  },
  34: {
    modern_translation_bn: "এবং আমি তোমাদের প্রতি সুস্পষ্ট ব্যাখ্যাধর্মী নির্দেশিকা ও নিদর্শনসমূহ (আয়াতিন মুবায়্যিনাত - Āyātin Mubayyināt), তোমাদের পূর্বে যারা অতীত হয়ে গেছে তাদের ঐতিহাসিক বাস্তব দৃষ্টান্ত (মাসাল - Mathal) এবং সচেতন আত্মনিয়ন্ত্রণকারীদের (আল-মুত্তাকীন - Al-Muttaqīn) জন্য এক সমৃদ্ধ উপদেশ ও জীবনসংহিতা অবতীর্ণ করেছি।",
    modern_translation_en: "And We have certainly revealed unto you clarifying, axiomatic verses, illustrative precedents of those who passed away before you, and a transformative exhortation for the firewall-protected entities of conscious integrity (Al-Muttaqūn).",
    core_meaning_bn: "সুস্পষ্ট নিদর্শন, ঐতিহাসিক দৃষ্টান্ত ও মুত্তাকীদের জন্য দিকনির্দেশনা",
    core_meaning_en: "Clarifying signs, historical precedents, and didactic counsel for the mindful",
    meta_bn: "ইতিহাসের শিক্ষা ও আত্মিক সুরক্ষার পথ",
    meta_en: "Pedagogical archetypes, historical empiricism, and moral self-regulation",
    lexicon_modern_notes: "āyātin mubayyinātin: lucid self-evident signs; mathalan: comparative historical archetype; lil-muttaqīna: for those possessing cognitive shields/moral firewalls."
  },
  37: {
    modern_translation_bn: "এমন ব্যক্তিত্ব যাদেরকে বৈষয়িক ব্যবসা-বাণিজ্য ও ক্রয়-বিক্রয় পরম সত্তা আল্লাহর স্মরণ (যিকরুল্লাহ - Dhikrullāh), নিয়মতান্ত্রিক সংযোগ ও সালাত প্রতিষ্ঠা (ইকামুস সালাত - Iqāmus-Salāt) এবং সম্পদ পরিশুদ্ধকরণ যাকাত প্রদান (ঈতাউয যাকাত - Ītā'uz-Zakāt) থেকে উদাসীন বা বিচ্যুত করতে পারে না; তারা কেবল সেই চরম দিবসকে সমীহ করে যেদিন মানব অন্তঃকরণসমূহ ও দৃষ্টিশক্তি চরম ভীতি ও বিপর্যয়ে উলটপালট হয়ে যাবে (তাতাক্বাল্লাবু ফীহিল কুলূবু ওয়াল-আবসার - Tataqallabu fīhil-Qulūbu wal-Absār)।",
    modern_translation_en: "People whom neither commerce nor financial transactions can distract from the conscious remembrance of the Ultimate Creator (Allah), the regular establishment of systemic synchronization (Salah), and the institutional disbursement of economic purification (Zakah); they remain acutely mindful of a Day wherein both cognitive hearts and visual perceptions will be violently overturned.",
    core_meaning_bn: "বাণিজ্যিক ব্যস্ততার ঊর্ধ্বে আত্মিক সালাত, অর্থনৈতিক যাকাত ও পরকালীন সতর্কতা",
    core_meaning_en: "Transcending commercial distraction for conscious synchronization (Salah) and systemic purification (Zakah)",
    meta_bn: "অর্থনৈতিক জীবনের সাথে আধ্যাত্মিক অঙ্গীকারের মেলবন্ধন",
    meta_en: "Economic ethics, spiritual synchronization, and awareness of sensory disruption",
    lexicon_modern_notes: "lā tulhīhim: does not divert/distract them; iqāmas-salāt: establishing regular systemic prayer-connection; ītā'az-zakāt: systematic redistributive purification; tataqallabu: undergo turbulent inversion."
  },
  49: {
    modern_translation_bn: "কিন্তু পরম সত্য ও ন্যায়সঙ্গত অধিকার (আল-হাক্ক - Al-Haqq) যদি তাদের নিজেদের স্বার্থের অনুকূলে থাকে, তবে তারা পরম অনুগত ও বিনম্র বেশে (মুয'ইনীনা - Mudh'inīna) দ্রুত রসূলের দিকে ছুটে আসে।",
    modern_translation_en: "Yet, whenever the rightful claim and objective justice happens to align with their self-interest, they come hastening toward him in swift and eager compliance.",
    core_meaning_bn: "স্বার্থানুকূল হলে তবেই সত্যের কাছে নত হওয়ার কপট মানসিকতা",
    core_meaning_en: "Opportunistic adherence to justice only when favoring self-interest",
    meta_bn: "দ্বিচারিতা ও সুযোগসন্ধানী সুবিধাবাদ",
    meta_en: "Opportunistic jurisprudence and cognitive dissonance",
    lexicon_modern_notes: "al-haqqu: the legitimate right/objective truth; mudh'inīna: compliant out of self-interest/yielding swiftly."
  },
  56: {
    modern_translation_bn: "এবং তোমরা সচেতন সংযোগ ও সালাত প্রতিষ্ঠা কর (আকীমুস সালাত - Aqīmus-Salāt), সমাজকল্যাণমূলক পরিশুদ্ধকরণ যাকাত আদায় কর (আতুয যাকাত - Ātuz-Zakāt) এবং বার্তাবাহকের সুসংগত নির্দেশনার আনুগত্য কর (আতী'উর রসূল - Atī'ur-Rasūl), যাতে তোমরা সামগ্রিক ঐশী করুণা ও বিকাশের (তুরহামূন - Tur-hamūn) অধিকারী হতে পার।",
    modern_translation_en: "And establish systemic conscious synchronization (Salah), dispense economic purification (Zakah), and obey the Messenger's directives so that you may receive universal developmental mercy.",
    core_meaning_bn: "সালাত কায়েম, যাকাত প্রদান ও আনুগত্যের মাধ্যমে রহমত অর্জন",
    core_meaning_en: "Establishing conscious connection, institutional purification, and prophetic obedience",
    meta_bn: "সামষ্টিক অনুশাসন ও ঐশী কৃপা লাভ",
    meta_en: "Socio-spiritual cohesion and restorative mercy",
    lexicon_modern_notes: "aqīmū l-ṣalāh: establish regular prayer-connection; ātū l-zakāh: disburse social purification dues; turḥamūna: be granted regenerative divine mercy."
  }
};

let updatedCount = 0;
surah.ayahs.forEach(a => {
  if (updates[a.ayah]) {
    const u = updates[a.ayah];
    a.modern_translation_bn = u.modern_translation_bn;
    a.modern_translation_en = u.modern_translation_en;
    a.core_meaning_bn = u.core_meaning_bn;
    a.core_meaning_en = u.core_meaning_en;
    a.meta_bn = u.meta_bn;
    a.meta_en = u.meta_en;
    a.lexicon_modern_notes = u.lexicon_modern_notes;
    if (!a.metadata) a.metadata = {};
    a.metadata.consistency_4_82 = true;
    updatedCount++;
  }
});

fs.writeFileSync(surahPath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${updatedCount} ayahs in Surah 24.`);

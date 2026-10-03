// src/lib/articleTopics.ts
// Comprehensive thematic topic classification system for Quran Explore Pro articles

export interface ArticleSubtopic {
  id: string;
  name_bn: string;
  name_en: string;
  keywords: string[];
}

export interface ArticleTopic {
  id: string;
  slug: string;
  name_bn: string;
  name_en: string;
  description_bn: string;
  description_en: string;
  iconName: string;
  colorClass: string;
  bgLightClass: string;
  subtopics: ArticleSubtopic[];
  keywords: string[];
  sort_order: number;
}

export const ARTICLE_TOPICS: ArticleTopic[] = [
  {
    id: "tawheed-aqeedah",
    slug: "tawheed-aqeedah",
    name_bn: "তাওহীদ, আক্বীদা ও ঐশী সত্ত্বা",
    name_en: "Tawheed, Creed & Divine Attributes",
    description_bn: "আল্লাহর একত্ববাদ, আহাদ ও আস-সামাদ, শিরকের সূক্ষ্ম স্বরূপ, অদৃশ্য জগত, মালাইকা, জ্বিন এবং সত্য উপলব্ধির কুরআনিক মূলধারা।",
    description_en: "Monotheism, divine names and attributes, dismantling polytheism, unseen realms, angels, and jinn in the Quran.",
    iconName: "Sparkles",
    colorClass: "text-amber-500",
    bgLightClass: "bg-amber-500/10 border-amber-500/20",
    sort_order: 1,
    subtopics: [
      {
        id: "allah-names",
        name_bn: "আল্লাহর পরিচয় ও গুণাবলী",
        name_en: "Divine Names & Attributes",
        keywords: ["আল্লাহ", "আহাদ", "আস-সামাদ", "আল্লাহর হাত", "আল্লাহর চেহারা", "আল্লাহর ঘর", "রব", "ইলাহ", "আল্লাহু আকবার"],
      },
      {
        id: "shirk-tauheed",
        name_bn: "শিরক ও তাওহীদের সীমারেখা",
        name_en: "Shirk vs Tawheed",
        keywords: ["শিরক", "মুশরিক", "তাওহীদ", "শাফায়াত", "মধ্যস্থতা", "তাগুত", "মুশরিক কারা"],
      },
      {
        id: "unseen-entities",
        name_bn: "মালাইকা, জ্বিন ও শয়তান",
        name_en: "Angels, Jinn & Satan",
        keywords: ["মালাইকা", "মালাক", "জিব্রাইল", "মিকাইল", "জ্বিন", "জ্বীন", "ইবলিস", "শয়তান", "শয়তানের ইবাদত"],
      },
      {
        id: "covenant-fitrah",
        name_bn: "আদি অঙ্গীকার ও ফিতরাত",
        name_en: "Primordial Covenant & Fitrah",
        keywords: ["আলাস্তু বিরাব্বিকুম", "মীসাক", "আহদে আলাস্ত", "ফিতরাত", "বনী আদম"],
      },
    ],
    keywords: [
      "তাওহীদ", "তাওহিদ", "শিরক", "মুশরিক", "আল্লাহ", "আহাদ", "আস-সামাদ", "মালাইকা", "মালাক",
      "জিব্রাইল", "মিকাইল", "জ্বিন", "জ্বীন", "ইবলিস", "শয়তান", "শয়তানের ইবাদত", "আলাস্তু",
      "আদি অঙ্গীকার", "আল্লাহর হাত", "আল্লাহর চেহারা", "শাফায়াত", "ইলাহ", "রব", "আল্লাহ কার সাথে আছেন"
    ],
  },
  {
    id: "linguistics-semantics",
    slug: "linguistics-semantics",
    name_bn: "কুরআনিক শব্দতত্ত্ব ও ভাষাতত্ত্ব",
    name_en: "Quranic Linguistics & Root Semantics",
    description_bn: "আরবি শব্দমূল (Roots), পরিভাষা বিনির্মাণ, প্রচলিত অনুবাদ বনাম কুরআনিক অর্থ, হুরূফুল মুকাত্তাআত ও ভাষাতাত্ত্বিক নিখুঁত সামঞ্জস্য।",
    description_en: "Root-level morphological analysis, vocabulary deconstruction, nuances of Arabic syntax, and untangling translation fallacies.",
    iconName: "BookOpen",
    colorClass: "text-blue-500",
    bgLightClass: "bg-blue-500/10 border-blue-500/20",
    sort_order: 2,
    subtopics: [
      {
        id: "root-analysis",
        name_bn: "শব্দমূল (Root) ও ব্যুৎপত্তি",
        name_en: "Root Etymology",
        keywords: ["শব্দমূল", "রুট", "শব্দতত্ত্ব", "ভাষাতত্ত্ব", "কোর মিনিং", "ভাষাগত"],
      },
      {
        id: "translation-paradox",
        name_bn: "প্রচলিত অনুবাদ বনাম কুরআনিক অর্থ",
        name_en: "Translation Paradoxes",
        keywords: ["অনুবাদ", "প্রচলিত অর্থ", "আল-আরদ", "দুনিয়া", "নিসা মানে কি", "যাক্কূম", "মাইদা কি"],
      },
      {
        id: "grammar-syntax",
        name_bn: "ব্যাকরণ ও অলংকারশাস্ত্র",
        name_en: "Grammar & Rhetoric",
        keywords: ["ব্যাকরণ", "যা-লিকা", "ইসমুল ইশারা", "কসম", "লা উক্বসিমু", "হরফুল-মুখাত্তা", "আলিফ লাম মীম"],
      },
      {
        id: "glossary-terms",
        name_bn: "কুরআনিক পরিভাষাকোষ",
        name_en: "Quranic Glossary",
        keywords: ["গ্লোসারি", "পরিভাষাকোষ", "শব্দের অর্থ", "টার্ম"],
      },
    ],
    keywords: [
      "শব্দমূল", "শব্দতত্ত্ব", "ভাষাতত্ত্ব", "ভাষাগত", "কোর মিনিং", "অনুবাদ সংকট", "আল-আরদ",
      "দুনিয়া", "যা-লিকা", "হুরূফুল মুকাত্তাআত", "হরফুল-মুখাত্তা", "কসম", "লা উক্বসিমু",
      "গ্লোসারি", "পরিভাষাকোষ", "শব্দের অর্থ", "কিতাব ও ‘আরবি’", "আলিফ লাম মীম"
    ],
  },
  {
    id: "science-cosmic-os",
    slug: "science-cosmic-os",
    name_bn: "কুরআন, বিজ্ঞান ও মহাজাগতিক দর্শন",
    name_en: "Quran, Science & Cosmic System",
    description_bn: "মহাবিশ্বের সৃষ্টি, ইনফরমেশন থিওরি, মহাজাগতিক অপারেটিং সিস্টেম (Cosmic OS), জীববিজ্ঞান, জেনেটিক্স (DNA) ও বৈজ্ঞানিক তাদাব্বুর।",
    description_en: "Cosmic Operating System, information theory, astrophysics, expanding universe, genetics, DNA, and natural laws.",
    iconName: "Atom",
    colorClass: "text-emerald-500",
    bgLightClass: "bg-emerald-500/10 border-emerald-500/20",
    sort_order: 3,
    subtopics: [
      {
        id: "cosmic-os-framework",
        name_bn: "কসমিক ওএস ও ইনফরমেশন থিওরি",
        name_en: "Cosmic OS & Information Theory",
        keywords: ["কসমিক ওএস", "লওহে মাহফুজ", "মেটাডাটা", "প্রোটোকল", "ডাটা লগিং", "সিস্টেম আর্কিটেকচার"],
      },
      {
        id: "astronomy-origins",
        name_bn: "মহাবিশ্ব সৃষ্টি ও জ্যোতির্বিজ্ঞান",
        name_en: "Astrophysics & Cosmology",
        keywords: ["বিগ ব্যাং", "মহাবিশ্বের সম্প্রসারণ", "সৃষ্টি", "মহাজাগতিক", "সূর্য পশ্চিম থেকে", "মাশরিকাইন"],
      },
      {
        id: "biology-genetics",
        name_bn: "জীববিজ্ঞান, জিনোম ও মানবসৃষ্টি",
        name_en: "Biology, Genetics & DNA",
        keywords: ["ডিএনএ", "DNA", "জিনোম", "জীববিজ্ঞান", "ভ্রূণতত্ত্ব", "প্রাণের উৎপত্তি", "Abiogenesis"],
      },
      {
        id: "scientific-reflection",
        name_bn: "প্রকৃতি ও বৈজ্ঞানিক তাদাব্বুর",
        name_en: "Scientific Contemplation",
        keywords: ["বিজ্ঞানভিত্তিক", "নিদর্শন", "বিজ্ঞান", "প্রকৃতি"],
      },
    ],
    keywords: [
      "বিজ্ঞান", "বিজ্ঞানভিত্তিক", "কসমিক ওএস", "ডিএনএ", "DNA", "জিনোম", "জীববিজ্ঞান",
      "বিগ ব্যাং", "মহাবিশ্ব", "সম্প্রসারণ", "সৃষ্টিতত্ত্ব", "লওহে মাহফুজ", "মেটাডাটা",
      "ইনফরমেশন", "প্রোটোকল", "ভ্রূণতত্ত্ব", "জ্যোতির্বিজ্ঞান", "আর্কিটেকচার"
    ],
  },
  {
    id: "worship-salah-purification",
    slug: "worship-salah-purification",
    name_bn: "সালাত, সিয়াম ও ইবাদত পর্যালোচনা",
    name_en: "Salah, Fasting & Acts of Worship",
    description_bn: "সালাতের গভীর আত্মিক ও প্রায়োগিক রূপ, সমন্বিত অজু ও তাহারাত, রমাদান, সিয়াম, যাকাত, সাদাকা ও ইবাদতের কুরআনিক উদ্দেশ্য।",
    description_en: "The profound essence of Salah, holistic ablution and purity, fasting in Ramadan, Zakat, and righteous servitude.",
    iconName: "Flame",
    colorClass: "text-rose-500",
    bgLightClass: "bg-rose-500/10 border-rose-500/20",
    sort_order: 4,
    subtopics: [
      {
        id: "salah-core",
        name_bn: "সালাতের সারমর্ম ও কোর মিনিং",
        name_en: "Core Essence of Salah",
        keywords: ["সালাত", "নামাজ", "NAMAZ", "সালাতের কোর মিনিং", "আকিমিস সালাত", "সালাত নষ্ট করা", "রুকূ", "সিজদা", "জুমুআ"],
      },
      {
        id: "wudu-taharah",
        name_bn: "অজু ও সমন্বিত পরিশুদ্ধি",
        name_en: "Wudu & Holistic Purification",
        keywords: ["অজু", "তাহারাত", "তাতহীর", "পরিশুদ্ধি", "৫:৬", "পবিত্রতা"],
      },
      {
        id: "fasting-ramadan",
        name_bn: "সিয়াম, রমাদান ও ইফতার",
        name_en: "Fasting, Ramadan & Iftar",
        keywords: ["সিয়াম", "রমাদান", "ইফতার", "শবে কদর", "লাইলাতুল কদর", "রমজানে শয়তান"],
      },
      {
        id: "zakat-hajj",
        name_bn: "যাকাত, সাদাকা ও হজ",
        name_en: "Zakat, Charity & Hajj",
        keywords: ["যাকাত", "যাকাতের হার", "সাদাকা", "হজ", "তাওয়াফ", "আরাফাত", "কুরবান"],
      },
    ],
    keywords: [
      "সালাত", "নামাজ", "NAMAZ", "সালাতের কোর মিনিং", "অজু", "তাহারাত", "সিয়াম", "রমাদান",
      "ইফতার", "যাকাত", "সাদাকা", "হজ", "তাওয়াফ", "কুরবান", "ইবাদত", "আকিমিস সালাত",
      "জুমুআ", "সিজদা", "রুকূ"
    ],
  },
  {
    id: "society-family-ethics",
    slug: "society-family-ethics",
    name_bn: "সমাজ, পরিবার ও মানবমর্যাদা",
    name_en: "Society, Family & Human Dignity",
    description_bn: "দাম্পত্য ও পারিবারিক বন্ধন, নারীর অধিকার, মহর, পিতা-মাতার সম্মান, পোশাক ও শালীনতা, দাসত্ব নিরসন এবং মানবমর্যাদা।",
    description_en: "Family ethics, spousal bonds, women's rights, dowry (saduqat), modesty and attire, liberating captives, and parents' care.",
    iconName: "Users",
    colorClass: "text-purple-500",
    bgLightClass: "bg-purple-500/10 border-purple-500/20",
    sort_order: 5,
    subtopics: [
      {
        id: "marriage-family",
        name_bn: "বিবাহ ও পারিবারিক সম্পর্ক",
        name_en: "Marriage & Spousal Relations",
        keywords: ["বিবাহ", "নিকাহ", "স্বামী-স্ত্রী", "জাওজ", "পারিবারিক", "স্ত্রী প্রহার", "তালাক"],
      },
      {
        id: "women-rights-mahr",
        name_bn: "নারী অধিকার ও মহর",
        name_en: "Women's Rights & Mahr",
        keywords: ["মহর", "ছাদুক্বাত", "saduqat", "নারী অধিকার", "নিসা", "উত্তরাধিকার"],
      },
      {
        id: "attire-modesty",
        name_bn: "পোশাক, শালীনতা ও তাকওয়া",
        name_en: "Attire, Modesty & Taqua",
        keywords: ["পোশাক", "তাকওয়ার পোশাক", "হিজাব", "খিমার", "শালীনতা"],
      },
      {
        id: "human-dignity-emancipation",
        name_bn: "দাসত্বমুক্তি ও মানবমর্যাদা",
        name_en: "Emancipation & Human Dignity",
        keywords: ["দাসত্ব", "যুদ্ধবন্দী", "মানবমর্যাদা", "এতিম", "পিতামাতা", "পিতামাতার অধিকার"],
      },
    ],
    keywords: [
      "বিবাহ", "নিকাহ", "স্বামী-স্ত্রী", "জাওজ", "মহর", "ছাদুক্বাত", "নারী অধিকার",
      "পোশাক", "তাকওয়ার পোশাক", "হিজাব", "খিমার", "দাসত্ব", "যুদ্ধবন্দী", "মানবমর্যাদা",
      "পিতামাতা", "পিতামাতার অধিকার", "এতিম", "উত্তরাধিকার"
    ],
  },
  {
    id: "governance-economy-justice",
    slug: "governance-economy-justice",
    name_bn: "রাষ্ট্রনীতি, অর্থনীতি ও ন্যায়বিচার",
    name_en: "Governance, Economics & Justice",
    description_bn: "কুরআনে রাষ্ট্র ও নেতৃত্ব (উলিল-আমর), সুদমুক্ত অর্থনৈতিক ন্যায়বিচার, আমানত, চুক্তি, যুদ্ধনীতি এবং সামষ্টিক ইনসাফ প্রতিষ্ঠা।",
    description_en: "Governance, political leadership (Ulil-Amr), equitable economics, abolishing usury (riba), treaties, and social justice.",
    iconName: "ShieldCheck",
    colorClass: "text-indigo-500",
    bgLightClass: "bg-indigo-500/10 border-indigo-500/20",
    sort_order: 6,
    subtopics: [
      {
        id: "leadership-governance",
        name_bn: "নেতৃত্ব ও রাষ্ট্রনীতি (উলিল-আমর)",
        name_en: "Political Leadership & Statecraft",
        keywords: ["উলিল-আমর", "রাজনৈতিক", "রাষ্ট্রনীতি", "খিলাফত", "নেতৃত্ব", "সার্বভৌমত্ব", "হুকুম কেবল আল্লাহর"],
      },
      {
        id: "economy-anti-riba",
        name_bn: "অর্থনৈতিক ন্যায়বিচার ও রিবা",
        name_en: "Economic Justice & Anti-Riba",
        keywords: ["অর্থনীতি", "রিবা", "সুদ", "সম্পদ", "আমওয়াল", "সম্পদে আল্লাহর ভাগ", "লেনদেন"],
      },
      {
        id: "justice-ethics-war",
        name_bn: "সামাজিক ন্যায়বিচার ও যুদ্ধনীতি",
        name_en: "Social Justice & Ethics of Warfare",
        keywords: ["ন্যায়বিচার", "ইনসাফ", "যুদ্ধ", "আল-আনফাল", "চুক্তি", "৯:১-৬", "আমানত"],
      },
    ],
    keywords: [
      "রাজনৈতিক", "রাষ্ট্রনীতি", "উলিল-আমর", "খিলাফত", "সার্বভৌমত্ব", "অর্থনীতি",
      "রিবা", "সুদ", "সম্পদ", "আমওয়াল", "ন্যায়বিচার", "ইনসাফ", "যুদ্ধ", "আল-আনফাল",
      "হুকুম কেবল আল্লাহর", "চুক্তি"
    ],
  },
  {
    id: "prophets-historical-nations",
    slug: "prophets-historical-nations",
    name_bn: "নবী-রাসূল ও কুরআনিক ইতিহাস",
    name_en: "Prophets & Historical Narratives",
    description_bn: "নবী ও রাসূলের ভূমিকা, খাতামুন্নাবিয়্যীন, ঐতিহাসিক জাতিসমূহের উত্থান-পতন, আসহাবে কাহাফ ও প্রত্নতাত্ত্বিক নিদর্শন।",
    description_en: "The messengers and prophets, Seal of the Prophets, historical nations, lessons from the past, and archaeological reflections.",
    iconName: "Compass",
    colorClass: "text-teal-500",
    bgLightClass: "bg-teal-500/10 border-teal-500/20",
    sort_order: 7,
    subtopics: [
      {
        id: "prophets-messengers",
        name_bn: "নবী ও রাসূলের তত্ত্ব",
        name_en: "Prophet vs Messenger Nuances",
        keywords: ["নবী ও রসূল", "নবী ও রাসূল", "নবী", "রাসূল", "খাতামুন্নাবিয়্যীন", "শেষ নবী ও রাসুল", "মুহাম্মদ", "আহমদ"],
      },
      {
        id: "stories-of-prophets",
        name_bn: "নবীগণের ঐতিহাসিক বৃত্তান্ত",
        name_en: "Historical Accounts of Prophets",
        keywords: ["আদম", "আদমকে সিজদা", "ইব্রাহীম", "মূসা", "ঈসা", "সুলাইমান", "নুহ", "নৌকা", "যায়েদ"],
      },
      {
        id: "nations-kahf",
        name_bn: "বনী ইসরাইল ও প্রাচীন জাতিসমূহ",
        name_en: "Children of Israel & Ancient Peoples",
        keywords: ["বনী ইসরাইল", "ইসরাইল", "আসহাবে কাহাফ", "রাকীম", "ঐতিহাসিক", "মিরাজ"],
      },
    ],
    keywords: [
      "নবী", "রাসূল", "রসূল", "খাতামুন্নাবিয়্যীন", "শেষ নবী", "মুহাম্মদ", "আহমদ", "আদম",
      "ইব্রাহীম", "মূসা", "ঈসা", "সুলাইমান", "নুহ", "বনী ইসরাইল", "আসহাবে কাহাফ",
      "রাকীম", "মিরাজ", "যায়েদ"
    ],
  },
  {
    id: "afterlife-resurrection",
    slug: "afterlife-resurrection",
    name_bn: "পরকাল, পুনরুত্থান ও অন্তিম পরিণতি",
    name_en: "Hereafter, Resurrection & Accountability",
    description_bn: "মৃত্যুর মহাজাগতিক রূপ, বরযখ, কিয়ামত, আমলনামা, হিসাব-নিকাশ, জান্নাত ও জাহান্নামের প্রতীকী ও বাস্তব কুরআনিক বিশ্লেষণ।",
    description_en: "Cosmic death, resurrection, judgment, recorded deeds, Paradise, and Hellfire through rigorous Quranic lens.",
    iconName: "Clock",
    colorClass: "text-orange-500",
    bgLightClass: "bg-orange-500/10 border-orange-500/20",
    sort_order: 8,
    subtopics: [
      {
        id: "death-barzakh",
        name_bn: "মৃত্যু ও জীবনের মহাজাগতিক দর্শন",
        name_en: "Death & Life in Cosmic View",
        keywords: ["মৃত্যু ও জীবন", "মৃত্যু", "অকাল মৃত্যু", "লাশ দাফন", "মৃত ব্যক্তি"],
      },
      {
        id: "resurrection-qiyamah",
        name_bn: "কিয়ামত ও মহাজাগতিক পুনরুত্থান",
        name_en: "Qiyamah & Cosmic Resurrection",
        keywords: ["কিয়ামত", "কিয়ামতের আলামত", "পুলসিরাত", "পুনরুত্থান", "হিসাব"],
      },
      {
        id: "deeds-jannah-jahannam",
        name_bn: "আমলনামা, জান্নাত ও জাহান্নাম",
        name_en: "Accountability, Paradise & Hell",
        keywords: ["আমলনামা", "আমল নামা", "জান্নাত", "জাহান্নাম", "হূর", "হূর ও ঈন", "যাক্কূম"],
      },
    ],
    keywords: [
      "মৃত্যু", "মৃত্যু ও জীবন", "কিয়ামত", "কিয়ামতের আলামত", "পুলসিরাত", "আমলনামা",
      "আমল নামা", "হিসাব", "জান্নাত", "জাহান্নাম", "হূর", "যাক্কূম", "অকাল মৃত্যু",
      "লাশ দাফন", "পুনরুত্থান"
    ],
  },
  {
    id: "philosophy-contemporary-thought",
    slug: "philosophy-contemporary-thought",
    name_bn: "কুরআনিক জীবনদর্শন ও সমকালীন প্রাসঙ্গিকতা",
    name_en: "Quranic Philosophy & Critical Thinking",
    description_bn: "৪:৮২ লজিক্যাল কনসিস্টেন্সি, বিবেক ও আকলের প্রয়োগ, অন্ধ অনুকরণ বনাম স্বাধীন চিন্তা, দ্বীন বনাম মাযহাব এবং আধুনিক জিজ্ঞাসা।",
    description_en: "4:82 logical consistency, critical thinking, overcoming blind dogmatism, authentic Deen vs sectarianism, and answering contemporary doubts.",
    iconName: "HelpCircle",
    colorClass: "text-cyan-500",
    bgLightClass: "bg-cyan-500/10 border-cyan-500/20",
    sort_order: 9,
    subtopics: [
      {
        id: "logical-consistency",
        name_bn: "৪:৮২ ফিল্টার ও যুক্তিবাদী বিশ্লেষণ",
        name_en: "4:82 Logical Consistency",
        keywords: ["৪:৮২", "লজিক্যাল কনসিস্টেন্সি", "বিরোধ", "যৌক্তিক", "কুরআনে কোনো বিরোধ নেই"],
      },
      {
        id: "deen-vs-sectarianism",
        name_bn: "দ্বীন বনাম মাযহাব ও অন্ধত্ব",
        name_en: "Deen vs Sectarianism & Dogma",
        keywords: ["দ্বীন বনাম ধর্ম", "মাযহাব", "অন্ধ অনুকরণ", "বধির-মূক-অন্ধ", "হ্যামিলিনের বাঁশিওয়ালা", "প্রাণহীন দ্বীন"],
      },
      {
        id: "intellect-free-will",
        name_bn: "আকল, বিবেক ও স্বাধীন ইচ্ছা",
        name_en: "Intellect, Reason & Will",
        keywords: ["আকল ও বিবেক", "ঈমান ও ইচ্ছা", "চিন্তা ও গবেষণা", "স্বাধীন চেতনা", "মনস্তাত্ত্বিক", "অন্তরে মোহর", "মোহর", "খাতামাল্লাহ", "কলব"],
      },
      {
        id: "contemporary-answers",
        name_bn: "সমকালীন প্রশ্ন ও সংশয় নিরসন",
        name_en: "Addressing Contemporary Doubts",
        keywords: ["নাস্তিকের প্রশ্নের জবাব", "ডিবেট", "প্রশ্ন-উত্তর", "হাদিস সম্পর্কে আল্লাহর প্রশ্ন", "সত্য নির্ধারণ"],
      },
    ],
    keywords: [
      "৪:৮২", "লজিক্যাল কনসিস্টেন্সি", "আকল ও বিবেক", "অন্তরে মোহর", "মোহর", "খাতামাল্লাহ", "দ্বীন বনাম ধর্ম", "মাযহাব",
      "অন্ধ অনুকরণ", "বধির-মূক-অন্ধ", "হ্যামিলিনের বাঁশিওয়ালা", "নাস্তিকের প্রশ্নের জবাব",
      "চিন্তা ও গবেষণা", "স্বাধীন চেতনা", "সত্য নির্ধারণ", "প্রাণহীন দ্বীন", "ডিবেট"
    ],
  },
];

/**
 * Checks if an article matches a given topic
 */
export function isArticleInTopic(article: any, topic: ArticleTopic): boolean {
  if (!article || !topic) return false;

  const titleBn = (article.title_bn || "").toLowerCase();
  const titleEn = (article.title_en || "").toLowerCase();
  const slug = (article.slug || "").toLowerCase();
  const excerptBn = (article.excerpt_bn || "").toLowerCase();
  const tags: string[] = Array.isArray(article.tags) ? article.tags.map((t) => String(t).toLowerCase()) : [];

  // 1. Direct match on topic keywords
  for (const kw of topic.keywords) {
    const kwLower = kw.toLowerCase().trim();
    if (!kwLower) continue;

    // Check title or slug match
    if (titleBn.includes(kwLower) || slug.includes(kwLower) || (titleEn && titleEn.includes(kwLower))) {
      return true;
    }
    // Strict tag match (exact or tag contains specific keyword, not the other way around)
    if (tags.some((t) => {
      const cleanT = t.toLowerCase().trim();
      // Skip generic tags that shouldn't match wide keywords
      if (cleanT === "কুরআনিক" || cleanT === "গবেষণা" || cleanT === "research" || cleanT === "quranic") {
        return cleanT === kwLower;
      }
      return cleanT === kwLower || cleanT.includes(kwLower);
    })) {
      return true;
    }
  }

  // 2. Subtopic keywords match
  for (const sub of topic.subtopics) {
    for (const kw of sub.keywords) {
      const kwLower = kw.toLowerCase().trim();
      if (!kwLower) continue;

      if (titleBn.includes(kwLower) || slug.includes(kwLower) || (titleEn && titleEn.includes(kwLower))) {
        return true;
      }
      if (tags.some((t) => {
        const cleanT = t.toLowerCase().trim();
        if (cleanT === "কুরআনিক" || cleanT === "গবেষণা" || cleanT === "research" || cleanT === "quranic") {
          return cleanT === kwLower;
        }
        return cleanT === kwLower || cleanT.includes(kwLower);
      })) {
        return true;
      }
    }
  }

  // 3. Fallback check for excerpt if title was nuanced
  for (const kw of topic.keywords) {
    const kwLower = kw.toLowerCase().trim();
    if (kwLower.length >= 5 && excerptBn.includes(kwLower)) {
      return true;
    }
  }

  return false;
}

/**
 * Get all articles matching a topic
 */
export function getArticlesByTopic(topicSlug: string, articles: any[]): any[] {
  const topic = ARTICLE_TOPICS.find((t) => t.slug === topicSlug || t.id === topicSlug);
  if (!topic) return [];
  return articles.filter((art) => isArticleInTopic(art, topic));
}

/**
 * Get topic by slug
 */
export function getTopicBySlug(slug: string): ArticleTopic | undefined {
  return ARTICLE_TOPICS.find((t) => t.slug === slug || t.id === slug);
}

/**
 * Get all topics with live article counts
 */
export function getTopicsWithCounts(articles: any[]): Array<ArticleTopic & { articleCount: number }> {
  return ARTICLE_TOPICS.map((topic) => {
    const matching = articles.filter((art) => isArticleInTopic(art, topic));
    return {
      ...topic,
      articleCount: matching.length,
    };
  });
}

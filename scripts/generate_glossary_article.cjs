const fs = require('fs');
const path = require('path');

// We define our comprehensive dictionary of Quranic scientific terminology
const categories = [
  {
    id: "cosmology",
    name_bn: "মহাজাগতিক পদার্থবিজ্ঞান ও সৃষ্টিতত্ত্ব",
    icon: "🌌",
    terms: [
      {
        ar: "عَرْشٌ",
        trans: "‘Arsh",
        trad: "আল্লাহর সিংহাসন / রাজত্ব",
        sci: "The Supreme Cosmic Core / Central Mainframe Control Plane (মহাবিশ্বের কেন্দ্রীয় নিয়ন্ত্রণ স্তর ও পরম পরিচালন ফ্রেমওয়ার্ক)"
      },
      {
        ar: "كُرْسِيٌّ",
        trans: "Kursiy",
        trad: "আসন / বসার চেয়ার",
        sci: "The Operational Substrate & Dimensional Horizon (মহাবিশ্বের মৌলিক ভৌত কাঠামো ও সমস্ত কসমিক ডাইমেনশন পরিবেষ্টনকারী সাবস্ট্রেট)"
      },
      {
        ar: "سَمَاءٌ / سَمَاوَاتٌ",
        trans: "Samā' / Samāwāt",
        trad: "আকাশ / সপ্তাকাশ",
        sci: "Multiversal Dimensional Strata / Atmospheric & Cosmic Energy Layers (মহাজাগতিক বহুমাত্রিক স্তরবিন্যাস ও বায়ুমণ্ডলীয়-মহাকাশীয় শক্তিস্তর)"
      },
      {
        ar: "أَرْضٌ",
        trans: "Arḍ",
        trad: "পৃথিবী / মাটি",
        sci: "The Terrestrial Biosphere & Ground Level (জীবন ধারণের উপযোগী গ্রহীয় জীবমণ্ডল ও পার্থিব কার্যক্ষেত্র)"
      },
      {
        ar: "شَمْسٌ",
        trans: "Shams",
        trad: "সূর্য",
        sci: "The Central Stellar Fusion Engine (সৌরজগতের কেন্দ্রীয় থার্মোনিউক্লিয়ার ফিউশন চুল্লি ও তাপীয় বিকিরক)"
      },
      {
        ar: "قَمَرٌ",
        trans: "Qamar",
        trad: "চাঁদ / চন্দ্র",
        sci: "Orbital Reflector & Gravitational Tidal Stabilizer (মহাকর্ষীয় জোয়ার-ভাটা নিয়ামক এবং আলো প্রতিফলক উপগ্রহ)"
      },
      {
        ar: "نُجُومٌ",
        trans: "Nujūm",
        trad: "নক্ষত্র / তারকারাজি",
        sci: "Autonomous Stellar Fusion Oscillators & Deep-Space Beacons (স্বয়ংক্রিয় পারমাণবিক ফিউশন নক্ষত্র ও মহাকাশীয় স্থানাঙ্ক নির্দেশক)"
      },
      {
        ar: "فَلَكٌ",
        trans: "Falak",
        trad: "কক্ষপথ / ঘূর্ণনচক্র",
        sci: "Gravitational Geodesic Trajectory / Space-Time Orbit (স্পেস-টাইমে মহাকর্ষীয় বলরেখা অনুসারী সুনির্দিষ্ট গতিপথ)"
      },
      {
        ar: "بُرُوجٌ",
        trans: "Burūj",
        trad: "তারামণ্ডল / রাশি",
        sci: "Stellar Clusters & Galactic Structural Nodes (মহাজাগতিক গ্যালাকটিক কাঠামো ও বিশালাকার নক্ষত্রপুঞ্জ)"
      },
      {
        ar: "دُخَانٌ",
        trans: "Dukhān",
        trad: "ধোঁয়া",
        sci: "Primordial Interstellar Cosmic Gas & Plasma Cloud (সৃষ্টির আদিম উত্তপ্ত মহাজাগতিক গ্যাস ও প্লাজমা মেঘ)"
      },
      {
        ar: "رَتْقًا",
        trans: "Ratqan",
        trad: "যুক্ত / একত্রিত অবস্থা",
        sci: "The Primordial Cosmic Singularity (মহাবিস্ফোরণ বা বিগ ব্যাং-এর পূর্ববর্তী মহাবিশ্বের অবিভাজ্য পরম ঘনীভূত বিন্দু)"
      },
      {
        ar: "فَفَتَقْنَاهُمَا",
        trans: "Fa-fataqnāhumā",
        trad: "আমরা দুটিকে আলাদা করলাম",
        sci: "Cosmological Big Bang Expansion & Phase Decoupling (মহাজাগতিক সম্প্রসারণ ও স্থান-কালের মহাবিস্ফোরণমূলক উন্মোচন)"
      },
      {
        ar: "طَارِقٌ",
        trans: "Ṭāriq",
        trad: "রাতের আগমনকারী তারকা",
        sci: "Pulsar / Pulsating Neutron Star (নিয়মিত বিরতিতে তীব্র তেজস্ক্রিয় সংকেত নির্গমনকারী পালসার নিউট্রন তারকা)"
      },
      {
        ar: "خُنَّسٌ / كُنَّسٌ",
        trans: "Khunnas / Kunnas",
        trad: "অদৃশ্য পশ্চাদপসরণকারী ও ঝাড়ুদার তারকা",
        sci: "Black Holes / Gravitational Singularities (মহাকর্ষীয় ভ্যাকুয়াম যা পারিপার্শ্বিক বস্তু ও আলোকে গ্রাস করে অদৃশ্য করে দেয়)"
      },
      {
        ar: "شِهَابٌ ثَاقِبٌ",
        trans: "Shihābun Thāqib",
        trad: "জ্বলন্ত উল্কাপিণ্ড",
        sci: "Piercing High-Energy Plasma Projectile / Meteoric Kinetic Beam (তীব্র গতিসম্পন্ন উচ্চ-শক্তির প্লাজমা প্রজেক্টাইল ও উল্কা)"
      },
      {
        ar: "نُورٌ",
        trans: "Nūr",
        trad: "আলো",
        sci: "Reflected / Modulated Informational Illumination (পরোক্ষ, নিয়ন্ত্রিত ও তথ্যায়ন উপযোগী আলোর বিকিরণ)"
      },
      {
        ar: "ضِيَاءٌ",
        trans: "Ḍiyā'",
        trad: "উজ্জ্বল কিরণ / প্রখর আলো",
        sci: "Autonomous Direct Thermal Radiation (উৎসমূল থেকে সরাসরি নির্গত উচ্চ-তাপমাত্রার প্রাথমিক তেজস্ক্রিয় আলো)"
      },
      {
        ar: "ظُلُمَاتٌ",
        trans: "Ẓulumāt",
        trad: "অন্ধকারসমূহ",
        sci: "Entropic Void / Absence of Informational Energy (মহাজাগতিক আলোকহীন শূন্যতা ও তথ্যহীন অন্ধকারের বিভিন্ন স্তর)"
      },
      {
        ar: "مَطَرٌ / غَيْثٌ",
        trans: "Maṭar / Ghayth",
        trad: "বৃষ্টি",
        sci: "Atmospheric Hydrological Precipitation (বায়ুমণ্ডলীয় পানিচক্রের মাধ্যমে ঘনীভূত তরলের জীবনদায়ী বর্ষণ)"
      },
      {
        ar: "جِبَالٌ",
        trans: "Jibāl",
        trad: "পাহাড়-পর্বত",
        sci: "Tectonic Isostatic Stabilizers / Continental Roots (টেকটনিক প্লেটের ভারসাম্য রক্ষাকারী ভূগর্ভস্থ ভারসাম্যমূলক শিলাস্তম্ভ)"
      },
      {
        ar: "سِرَاجٌ",
        trans: "Sirāj",
        trad: "প্রদীপ",
        sci: "Self-Sustaining Luminous Fusion Engine (স্বয়ংসম্পূর্ণ পারমাণবিক শক্তি উৎপাদনকারী জ্বলন্ত নক্ষত্র বা সূর্য)"
      },
      {
        ar: "مَشَارِقُ وَمَغَارِبُ",
        trans: "Mashāriqu wa Maghārib",
        trad: "পূর্ব ও পশ্চিমসমূহ",
        sci: "Axial Tilts, Orbital Heliocentric Horizons & Multiple Solstices (গ্রহের অক্ষীয় হেলন ও কক্ষপথীয় আবর্তনের বহুবিধ দিগন্তবিন্দু)"
      },
      {
        ar: "سَبْعَ سَمَاوَاتٍ طِبَاقًا",
        trans: "Sab'a Samāwātin Ṭibāqā",
        trad: "সাতটি আকাশ স্তরে স্তরে",
        sci: "Multi-Tiered Stratified Atmospheric & Cosmic Continuum (বায়ুমণ্ডলের ৭টি স্তর এবং মহাবিশ্বের বহুমাত্রিক সুরক্ষাবলয়)"
      },
      {
        ar: "جَاذِبِيَّةٌ (جَذْبٌ)",
        trans: "Jadhb",
        trad: "আকর্ষণ",
        sci: "Gravitational Curvature / Fundamental Attractor Force (মহাবিশ্বের বস্তুপিণ্ডকে একত্রে ধারণকারী মহাকর্ষীয় বক্রতা)"
      },
      {
        ar: "أَثْقَالَهَا",
        trans: "Athqālahā",
        trad: "পৃথিবীর ভারী বোঝাসমূহ",
        sci: "Dense Magma, Core Minerals & Buried Geological Mass (ভূগর্ভস্থ ভারী গলিত ম্যাগমা ও অভ্যন্তরীণ ধাতব স্তর)"
      }
    ]
  },
  {
    id: "biology",
    name_bn: "জীববিজ্ঞান, ভ্রূণতত্ত্ব ও জেনেটিক্স",
    icon: "🧬",
    terms: [
      {
        ar: "خَلْقٌ",
        trans: "Khalq",
        trad: "সৃষ্টি করা",
        sci: "Biological Morphogenesis & Quantum Molecular Assembly (অনুপাতিক উপাদানের সুনির্দিষ্ট রাসায়নিক ও শারীরিক রূপায়ণ)"
      },
      {
        ar: "طِينٌ",
        trans: "Ṭīn",
        trad: "কাদামাটি",
        sci: "Hydrated Silicate Clay Matrix (প্রাক-জৈবিক অণু গঠনের অনুঘটক হিসেবে কাজ করা খনিজসমৃদ্ধ আর্দ্র সিলিকন মাটি)"
      },
      {
        ar: "صَلْصَالٌ",
        trans: "Ṣalṣāl",
        trad: "শুকনো ঝনঝনে মাটি",
        sci: "Dried Layered Clay Lattice (জৈব পলিমার ও প্রোটিন শৃঙ্খল এনকোড করার সক্ষমতাসম্পন্ন স্ফটিক স্তর)"
      },
      {
        ar: "حَمَإٍ مَّسْنُونٍ",
        trans: "Ḥama'in Masnūn",
        trad: "পচা কালো কাদা",
        sci: "Primordial Hydrocarbon Organic Sludge (কার্বন-যৌগ সমৃদ্ধ আদিম প্রাক-জৈবিক অ্যামিনো অ্যাসিডের স্যুপ)"
      },
      {
        ar: "مَاءٍ مَّهِينٍ",
        trans: "Mā'in Mahīn",
        trad: "তুচ্ছ পানি",
        sci: "Seminal Plasma Transport Medium (পুরুষ গ্যামেট বহনকারী জৈবিক সেমিনাল ফ্লুইড ও পুষ্টিরস)"
      },
      {
        ar: "نُطْفَةٌ",
        trans: "Nuṭfah",
        trad: "শুক্রবিন্দু / এক ফোঁটা পানি",
        sci: "The Single Fertilizing Gamete (নিষেধক্ষম একক শুক্রাণু বা হ্যাপ্লয়েড জনন কোষ)"
      },
      {
        ar: "نُطْفَةٍ أَمْشَاجٍ",
        trans: "Nuṭfatin Amshāj",
        trad: "মিশ্র শুক্রবিন্দু",
        sci: "Recombinant Zygote (শুক্রাণু ও ডিম্বাণুর সমন্বয়ে গঠিত ২৩ জোড়া ক্রোমোজোম সমৃদ্ধ দ্বি-গুণিতক জাইগোট)"
      },
      {
        ar: "عَلَقَةٌ",
        trans: "‘Alaqah",
        trad: "রক্তপিণ্ড / জমাট রক্ত",
        sci: "Blastocyst Implantation & Leech-like Embryo (জরায়ুগাত্রে প্রোথিত রক্তচোষার ন্যায় পুষ্টি শোষণকারী প্রাথমিক ভ্রূণ)"
      },
      {
        ar: "مُضْغَةٌ",
        trans: "Muḍghah",
        trad: "মাংসের পিণ্ড বা চর্বিত মাংস",
        sci: "Somite Differentiation Stage (দাঁতে চিবানো উপাদানের মতো খাঁজবিশিষ্ট সোমাইট বা কশেরুকা তৈরির ভ্রূণাবস্থা)"
      },
      {
        ar: "عِظَامٌ",
        trans: "'Iẓām",
        trad: "হাড় / অস্থি",
        sci: "Osteogenesis & Skeletal Cartilage Framework (ভ্রূণের তরুণাস্থি ও হাড়ের কাঠামোগত ভিত্তি তৈরি হওয়া)"
      },
      {
        ar: "لَحْمٌ",
        trans: "Laḥm",
        trad: "গোশত / মাংস",
        sci: "Myogenesis & Muscular Tissue Sheathing (কঙ্কালতন্ত্রের ওপর পেশীকলা ও সংযোগকারী তন্তুর আবরণী বিন্যাস)"
      },
      {
        ar: "خَلْقًا آخَرَ",
        trans: "Khalqan Ākhar",
        trad: "অন্য এক সৃষ্টি",
        sci: "Encephalization & Sentient Human Emergence (মস্তিষ্কের কগনিটিভ নিউরো-সার্কিট ও মানুষের স্বকীয় চেতনার উন্মেষ)"
      },
      {
        ar: "جَنِينٌ",
        trans: "Janīn",
        trad: "গর্ভস্থ সন্তান / ভ্রূণ",
        sci: "The Concealed Intrauterine Fetus (দৃষ্টির অন্তরালে জরায়ুর ত্রিস্তর অন্ধকারে সংরক্ষিত ভ্রূণ)"
      },
      {
        ar: "دَابَّةٌ",
        trans: "Dābbah",
        trad: "প্রাণী / জীবজন্তু",
        sci: "Motile Heterotrophic Organism (পানি-ভিত্তিক গতিশীল কোষীয় জীব যা ভূমিতে সঞ্চরণশীল)"
      },
      {
        ar: "زَوْجَيْنِ اثْنَيْنِ",
        trans: "Zawjaynil Ithnayn",
        trad: "জোড়ায় জোড়ায়",
        sci: "Genetic Complementarity & Sexual Dimorphism (জৈবিক দ্বৈততা, বিপরীত লিঙ্গীয় প্রজনন ও ডিএনএ ক্ষারক জোড়া)"
      },
      {
        ar: "حَبَّةٍ",
        trans: "Ḥabbah",
        trad: "শস্যকণা / বীজ",
        sci: "Botanical Genetic Embryo & Dormant Food Capsule (উদ্ভিদের জিনগত ব্লুপ্রিন্ট ধারণকারী সুপ্ত বীজকণা)"
      },
      {
        ar: "شَجَرَةٌ",
        trans: "Shajarah",
        trad: "গাছ / বৃক্ষ",
        sci: "Autotrophic Photosynthetic Biological Factory (সূর্যরশ্মি ও কার্বন-ডাই-অক্সাইডকে জৈব শক্তিতে রূপান্তরকারী উদ্ভিদ)"
      },
      {
        ar: "حَبْلِ الْوَرِيدِ",
        trans: "Ḥablil Warīd",
        trad: "ঘাড়ের রগ",
        sci: "The Jugular Neuro-Vascular Axis (মস্তিষ্কে রক্ত ও অক্সিজেন সরবরাহকারী প্রধানতম কেন্দ্রীয় রক্তনালী)"
      },
      {
        ar: "أَكْمَامٌ",
        trans: "Akmām",
        trad: "ফলের আবরণ বা থলে",
        sci: "Protective Botanical Calyx & Pericarp (বীজ ও ফলকে বাহ্যিক পরিবেশ থেকে সুরক্ষা প্রদানকারী প্রাকৃতিক আবরণ)"
      },
      {
        ar: "أَرْحَامٌ",
        trans: "Arḥām",
        trad: "মাতৃগর্ভ / জরায়ুসমূহ",
        sci: "Uterine Micro-Bio-Incubator (ভ্রূণ বিকাশের সর্বোত্তম পুষ্টি, তাপমাত্রা ও তরলচাপ নিয়ন্ত্রিত জৈবিক গর্ভকোষ)"
      },
      {
        ar: "لَبَنٌ خَالِصٌ",
        trans: "Labanun Khāliṣ",
        trad: "বিশুদ্ধ দুধ",
        sci: "Biochemically Filtered Maternal Milk (পরিপাককৃত খাদ্য ও রক্তের জটিল ছাঁকন প্রক্রিয়ায় উৎপন্ন পুষ্টিকর স্তন্যদুগ্ধ)"
      },
      {
        ar: "نَحْلٌ",
        trans: "Naḥl",
        trad: "মৌমাছি",
        sci: "Social Insect with Vector Navigation Algorithms (জটিল জ্যামিতিক স্থাপত্য ও রাসায়নিক প্রক্রিয়ায় মধু উৎপাদনকারী পতঙ্গ)"
      },
      {
        ar: "شِفَاءٌ",
        trans: "Shifā'",
        trad: "নিরাময় / আরোগ্য",
        sci: "Biological Homeostasis Restoration (দেহের রোগ প্রতিরোধ ব্যবস্থার মাধ্যমে ক্ষতিকর প্যাথোজেন ধ্বংস ও সাম্যাবস্থা ফিরিয়ে আনা)"
      },
      {
        ar: "بَنَانَهُ",
        trans: "Banānahu",
        trad: "আঙ্গুলের ডগা",
        sci: "Dermatoglyphic Fingerprint Ridge Patterns (প্রতিটি মানুষের অনন্য ও অপরিবর্তনীয় আঙ্গুলের ছাপের বায়োমেট্রিক কোড)"
      },
      {
        ar: "جِلْدٌ / جُلُودٌ",
        trans: "Jild / Julūd",
        trad: "চামড়া / ত্বক",
        sci: "Integumentary Sensory Receptor Plane (ব্যথা ও তাপমাত্রার নিউরোরিসেপ্টর সমৃদ্ধ বহিরাবরণী ত্বক)"
      }
    ]
  },
  {
    id: "cognition",
    name_bn: "চেতনা, মনস্তত্ত্ব ও নিউরো-কগনিশন",
    icon: "🧠",
    terms: [
      {
        ar: "عَقْلٌ",
        trans: "‘Aql",
        trad: "বুদ্ধি / বিবেচনা",
        sci: "Prefrontal Rational Deliberation (তথ্য বিশ্লেষণ, আবেগ নিয়ন্ত্রণ ও লজিক্যাল কার্যকারণ অনুধাবনের মস্তিষ্কবৃত্তি)"
      },
      {
        ar: "قَلْبٌ",
        trans: "Qalb",
        trad: "অন্তর / হৃদয়",
        sci: "The Core Neuro-Emotional Evaluative Center (মস্তিষ্ক ও স্নায়ুতন্ত্রের মূল্যবোধ, বিশ্বাস ও সংবেদনশীলতার সংশ্লেষণ কেন্দ্র)"
      },
      {
        ar: "فُؤَادٌ",
        trans: "Fu'ād",
        trad: "মর্মস্থল / মন",
        sci: "Deep Intuitive Perception Nexus (তীব্র মানসিক ধাক্কা ও তাৎক্ষণিক সচেতন উপলব্ধি ধারণকারী অন্তর্দৃষ্টি কেন্দ্র)"
      },
      {
        ar: "صَدْرٌ / صُدُورٌ",
        trans: "Ṣadr / Ṣudūr",
        trad: "বক্ষ / বুক",
        sci: "Psychosomatic Emotional Resonance Interface (মানসিক চাপ, উৎকণ্ঠা বা আনন্দের জৈব-রাসায়নিক অনুভূতির প্রতিচ্ছবিস্থল)"
      },
      {
        ar: "نَفْسٌ",
        trans: "Nafs",
        trad: "আত্মা / মন",
        sci: "The Integrated Self / Ego-Consciousness (শারীরিক প্রবৃত্তি ও মানসিক পরিচয়ের সমন্বিত আত্মসত্তা)"
      },
      {
        ar: "نَفْسٌ أَمَّارَةٌ",
        trans: "Nafsun Ammārah",
        trad: "মন্দকর্মে প্ররোচনাকারী আত্মা",
        sci: "Unregulated Basal Limbic Drives (মস্তিষ্কের আদিম লিম্বিক সিস্টেম পরিচালিত অন্ধ আবেগ ও অনিয়ন্ত্রিত কামনা)"
      },
      {
        ar: "نَفْسٌ لَوَّامَةٌ",
        trans: "Nafsun Lawwāmah",
        trad: "অনুশোচনাকারী আত্মা",
        sci: "Meta-Cognitive Superego / Moral Self-Auditing (নিজের আচরণ পর্যালোচনা ও ভুল সংশোধনের আত্মমূল্যায়নকারী বিবেক)"
      },
      {
        ar: "نَفْسٌ مُطْمَئِنَّةٌ",
        trans: "Nafsun Muṭma'innah",
        trad: "প্রশান্ত আত্মা",
        sci: "Homeostatic Psychic Equilibrium (আবেগ, বুদ্ধি ও পরম সত্যের এলাইনমেন্টে অর্জিত শান্ত ও স্থিতিশীল মানসিক অবস্থা)"
      },
      {
        ar: "هَوَىٰ",
        trans: "Hawā",
        trad: "খেয়ালখুশি / নফসের কামনা",
        sci: "Impulsive Dopaminergic Addiction / Cognitive Bias (যুক্তিহীন আত্মকেন্দ্রিক কামনা ও তাৎক্ষণিক তৃপ্তির অন্ধ তাড়না)"
      },
      {
        ar: "وَسْوَاسٌ",
        trans: "Waswās",
        trad: "শয়তানের ফিসফিসানি / কুমন্ত্রণা",
        sci: "Intrusive Cognitive Noise / Subconscious Negative Firing (অবচেতন মন থেকে উঠে আসা ক্ষতিকর বিভ্রান্তিকর চিন্তার অনুপ্রবেশ)"
      },
      {
        ar: "سَمْعٌ",
        trans: "Sam'",
        trad: "শ্রবণশক্তি",
        sci: "Auditory Acoustic Sensor Grid (শব্দতরঙ্গ গ্রহণ ও মস্তিষ্কের টেম্পোরাল লোবে তার ভাষাতাত্ত্বিক ডিকোডিং)"
      },
      {
        ar: "بَصَرٌ",
        trans: "Baṣar",
        trad: "দৃষ্টিশক্তি",
        sci: "Visual Optical Processing (ফটোরিসেপ্টরের মাধ্যমে আলোর প্রতিবিম্বকে ত্রিমাত্রিক তথ্যে রূপান্তরকরণ)"
      },
      {
        ar: "بَصِيرَةٌ",
        trans: "Baṣīrah",
        trad: "অন্তর্দৃষ্টি / চাক্ষুষ জ্ঞান",
        sci: "Higher-Order Epistemic Insight (বাহ্যিক দৃশ্যের বাইরে গিয়ে সিস্টেমের অন্তর্নিহিত সত্য অনুধাবনের বোধশক্তি)"
      },
      {
        ar: "ذِكْرٌ",
        trans: "Dhikr",
        trad: "স্মরণ / জিকির",
        sci: "Active Working Memory Retrieval & Cognitive Anchoring (পরম সত্যের নির্দেশনাকে নিউরাল নেটওয়ার্কে অবিরত রিফ্রেশ রাখা)"
      },
      {
        ar: "غَفْلَةٌ",
        trans: "Ghaflah",
        trad: "উদাসীনতা / গাফিলতি",
        sci: "Attentional Blinking & Cognitive Dormancy (গুরুত্বপূর্ণ বাস্তবতার প্রতি মস্তিষ্কের অসচেতনতা ও সেন্সরি ফিল্টারিং ফেইলিউর)"
      },
      {
        ar: "ظَنٌّ",
        trans: "Ẓann",
        trad: "ধারণা / সন্দেহ",
        sci: "Empirically Unverified Hypothesis / Subjective Conjecture (প্রমাণহীন অনুমান যা সত্যের কোনো বিকল্প হতে পারে না)"
      },
      {
        ar: "يَقِينٌ",
        trans: "Yaqīn",
        trad: "নিশ্চিত বিশ্বাস",
        sci: "High-Certainty Empirical & Logical Proof (যাচাইকৃত তথ্য ও অনড় বুদ্ধিবৃত্তিক স্থিরতা)"
      },
      {
        ar: "رَيْبٌ",
        trans: "Rayb",
        trad: "সংশয় / দ্বিধা",
        sci: "Epistemic Ambiguity / Cognitive Dissonance (যৌক্তিক প্রমাণ না থাকার ফলে সৃষ্ট অস্থির দোদুল্যমানতা)"
      },
      {
        ar: "صَبْرٌ",
        trans: "Ṣabr",
        trad: "ধৈর্য",
        sci: "Impulse Inhibition & Long-Term Resilience (প্রতিকূলতায় আবেগকে সংবরণ এবং দূরদর্শী লক্ষ্যে অবিচল থাকার নিউরাল নিয়ন্ত্রণ)"
      },
      {
        ar: "شُكْرٌ",
        trans: "Shukr",
        trad: "কৃতজ্ঞতা",
        sci: "Positive Feedback Affirmation & Resource Recognition (উপলব্ধ নিয়ামতের সঠিক মূল্যায়ন ও ইতিবাচক মানসিক সংহতি)"
      }
    ]
  },
  {
    id: "forces",
    name_bn: "মহাজাগতিক বল, প্লাজমা ও অদৃশ্য সত্তাসমূহ",
    icon: "⚡",
    terms: [
      {
        ar: "مَلَائِكَةٌ",
        trans: "Malā'ikah",
        trad: "ফেরেশতাগণ",
        sci: "The Fundamental Forces of Nature / Universal System Laws (মহাবিশ্বের প্রাকৃতিক বলসমূহ, কোয়ান্টাম নিয়ম ও অবিনশ্বর প্রোগ্রামড শক্তি)"
      },
      {
        ar: "جِنٌّ",
        trans: "Jinn",
        trad: "জ্বীন জাতি",
        sci: "The Hidden Bio-Electric & Plasma Energy Spectrum (দৃশ্যমান আলোক বর্ণালীর বাইরের প্লাজমা শক্তিপ্রবাহ ও অবচেতন প্রবৃত্তি)"
      },
      {
        ar: "إِبْلِيسُ",
        trans: "Iblīs",
        trad: "ইবলিস / প্রধান শয়তান",
        sci: "The Core Egoistic Lockdown / Primal Resistance Matrix (অহংকার ও আত্মম্ভরিতার কারণে মেইনফ্রেমের কমান্ড প্রত্যাখ্যানকারী লজিক্যাল ডেডলক)"
      },
      {
        ar: "شَيْطَانٌ",
        trans: "Shayṭān",
        trad: "শয়তান",
        sci: "The Active System Malware / Deviant Operating Condition (সোর্স ফাইল থেকে বিচ্যুত একটি ক্ষতিকর অবস্থা যা সিস্টেমে বিভ্রান্তি ছড়ায়)"
      },
      {
        ar: "مَارِجٍ مِّن نَّارٍ",
        trans: "Mārijin min Nār",
        trad: "ধূম্রবিহীন শিখাহীন আগুন",
        sci: "Pure Ionized Plasma Cascade / High-Frequency Electromagnetic Energy (কম্পনশীল, তীব্র গতিময় ও ধোঁয়াহীন বিশুদ্ধ শক্তিপ্রবাহ)"
      },
      {
        ar: "رُوحٌ",
        trans: "Rūḥ",
        trad: "রূহ / আত্মা",
        sci: "The Life-Animating Meta-Code / Quantum Divine Pulse (জড়দেহের ভেতরে জৈব-চেতনার সঞ্চারকারী ঐশী তথ্যপ্রবাহ ও কোয়ান্টাম স্পার্ক)"
      },
      {
        ar: "جِبْرِيلُ (الرُّوحُ الْأَمِينُ)",
        trans: "Jibrīl",
        trad: "জিব্রাইল / বিশ্বস্ত আত্মা",
        sci: "The Supreme High-Fidelity Data-Transmission Vector (ওহী বা ঐশী তথ্য বিকৃতিহীনভাবে নবীদের নিউরাল রিসেপ্টরে সরবরাহকারী দূত-বল)"
      },
      {
        ar: "مِيكَائِيلُ",
        trans: "Mīkā'īl",
        trad: "মিকাইল",
        sci: "The Universal Resource Distribution & Thermodynamic Balancing Force (মহাবিশ্বের ভর ও শক্তির প্রাকৃতিক বণ্টনকারী নিয়ম)"
      },
      {
        ar: "مَلَكُ الْمَوْتِ",
        trans: "Malakul Mawt",
        trad: "মৃত্যুর ফেরেশতা",
        sci: "The Biological System Termination & Extraction Protocol (দেহ থেকে চেতনা ও প্রাণশক্তি বিচ্ছিন্নকারী প্রাকৃতিক এন্ট্রপিক নিয়ম)"
      },
      {
        ar: "قَرِينٌ",
        trans: "Qarīn",
        trad: "সঙ্গী শয়তান",
        sci: "The Entangled Subconscious Alter-Ego / Internal Neural Counterpart (মানুষের অবচেতন প্রবৃত্তির সাথে সহাবস্থানকারী নেতিবাচক প্রেষণা)"
      },
      {
        ar: "حَفَظَةٌ",
        trans: "Ḥafaẓah",
        trad: "সংরক্ষণকারী ফেরেশতা",
        sci: "Environmental & Biological Equilibrium Sentinel Forces (মানবদেহ ও প্রকৃতিকে আকস্মিক মহাজাগতিক ক্ষয় থেকে রক্ষাকারী বলসমূহ)"
      },
      {
        ar: "كِرَامًا كَاتِبِينَ",
        trans: "Kirāman Kātibīn",
        trad: "আমল লেখক ফেরেশতাদ্বয়",
        sci: "The Continuous Quantum Ledger Recorders (মানুষের প্রতিটি চিন্তা, কথা ও কর্মের স্থান-কালে সংরক্ষিত অমোচনীয় কোয়ান্টাম এন্ট্রপি রেকর্ডার)"
      },
      {
        ar: "زَبَانِيَةٌ",
        trans: "Zabāniyah",
        trad: "জাহান্নামের কঠোর প্রহরী",
        sci: "Irreversible Thermodynamic Degradation Forces (থার্মাল রিট্রিবিউটিভ জোনে বিচ্যুত শক্তি ও বস্তুকে চূর্ণ-বিচূর্ণকারী চরম বলসমূহ)"
      },
      {
        ar: "حَمَلَةُ الْعَرْشِ",
        trans: "Ḥamalatul 'Arsh",
        trad: "আরশ বহনকারী ফেরেশতাগণ",
        sci: "The Structural Pillar Forces of the Multiverse (মহাবিশ্বের মৌলিক ভৌত ও মহাকর্ষীয় ভারসাম্য ধরে রাখা আটটি মহাজাগতিক ভিত্তি)"
      },
      {
        ar: "شَيَاطِينُ الْإِنسِ وَالْجِنِّ",
        trans: "Shayāṭīnul Insi wal-Jinn",
        trad: "মানুষ ও জিনের মধ্য থেকে শয়তানরা",
        sci: "Biological & Subtle Malicious Vectors (দৃশ্যমান মানুষ ও অদৃশ্য অবচেতন উভয়ের মধ্য থেকে বিচ্যুত ধ্বংসাত্মক উপাদান)"
      }
    ]
  },
  {
    id: "system",
    name_bn: "সিস্টেম আর্কিটেকচার, ভারসাম্য ও জীবনবিধান",
    icon: "⚖️",
    terms: [
      {
        ar: "دِينٌ",
        trans: "Dīn",
        trad: "ধর্ম",
        sci: "The Unified Systemic Life-Architecture (জীবন ও মহাবিশ্ব পরিচালনার একক ভারসাম্যপূর্ণ সার্বজনীন আইনকাঠামো)"
      },
      {
        ar: "شَرِيعَةٌ",
        trans: "Sharī'ah",
        trad: "শরীয়ত / ধর্মীয় আইন",
        sci: "Operational Life-Source Protocols (জীবনকে সুস্থ ও পরিশুদ্ধ রাখার জন্য প্রণীত প্রবহমান আইনগত গাইডলাইন)"
      },
      {
        ar: "حُكْمٌ",
        trans: "Ḥukm",
        trad: "শাসন / ফয়সালা",
        sci: "Executive Invariant Arbiter Ruling (সার্বভৌম নীতিগত কর্তৃত্ব ও চূড়ান্ত কার্যনির্বাহী সিদ্ধান্ত)"
      },
      {
        ar: "أَمْرٌ",
        trans: "Amr",
        trad: "আদেশ",
        sci: "The Direct Quantum Command Vector (মহাবিশ্বে কোনো ঘটনার সূচনা বা রূপান্তরের জন্য প্রদত্ত পরম আদেশ)"
      },
      {
        ar: "قَدَرٌ / تَقْدِيرٌ",
        trans: "Qadar / Taqdīr",
        trad: "ভাগ্য / তাকদীর",
        sci: "Calculated Physical Constants & Quantum Parameters (প্রতিটি বস্তুর জন্য মহাবিশ্বে পূর্বনির্ধারিত গাণিতিক সীমা ও সম্ভাবনা)"
      },
      {
        ar: "مِيزَانٌ",
        trans: "Mīzān",
        trad: "দাঁড়িপাল্লা",
        sci: "The Universal Conservation Laws & Dynamic Equilibrium (ভর, শক্তি, তাপগতিবিদ্যা ও নৈতিকতার অপরিবর্তনীয় ভারসাম্য)"
      },
      {
        ar: "صِرَاطٌ مُسْتَقِيمٌ",
        trans: "Ṣirāṭul Mustaqīm",
        trad: "সোজা সরল পথ",
        sci: "The Optimized Least-Resistance Geodesic Path (বিচ্যুতিমুক্ত, সর্বনিম্ন এন্ট্রপি ও সর্বাধিক ভারসাম্যপূর্ণ সঠিক জীবনগতিপথ)"
      },
      {
        ar: "فِطْرَةٌ",
        trans: "Fiṭrah",
        trad: "স্বভাবজাত প্রকৃতি",
        sci: "Innate Biological & Moral Firmware (মানুষের জন্মগত নিউরো-বায়োলজিক্যাল ডিজাইন ও সত্যমুখী মৌলিক গঠন)"
      },
      {
        ar: "خَلِيفَةٌ",
        trans: "Khalīfah",
        trad: "প্রতিনিধি",
        sci: "The Successive Evolutionary Trustee (পৃথিবীর দায়িত্বপ্রাপ্ত উত্তরসূরি প্রজাতি যে স্বাধীন বুদ্ধিমত্তায় সিস্টেম পরিচালনা করে)"
      },
      {
        ar: "حَقٌّ",
        trans: "Ḥaqq",
        trad: "সত্য / অধিকার",
        sci: "Objective Invariant Reality (মহাবিশ্বের অপরিবর্তনীয় বাস্তবতা ও প্রমাণিত অকাট্য সত্য)"
      },
      {
        ar: "بَاطِلٌ",
        trans: "Bāṭil",
        trad: "মিথ্যা / বাতিল",
        sci: "Entropic Illusion / Non-Existent Error State (ভিত্তিহীন বিভ্রান্তি যা সত্যের সামনে বিলীন হতে বাধ্য)"
      },
      {
        ar: "سُنَّةُ اللَّهِ",
        trans: "Sunnatullāh",
        trad: "আল্লাহর নিয়ম",
        sci: "The Invariant Laws of Nature (মহাবিশ্বের অপরিবর্তনীয় প্রাকৃতিক নিয়ম যা কখনো পাল্টায় না বা ব্যতিক্রম হয় না)"
      },
      {
        ar: "عَهْدٌ / مِيثَاقٌ",
        trans: "'Ahd / Mīthāq",
        trad: "অঙ্গীকার / চুক্তি",
        sci: "The Foundational Cosmic System Contract (স্রষ্টা ও সৃষ্টির মধ্যে বিদ্যমান অস্তিত্ব ও বিবেকের মৌলিক প্রতিশ্রুতি)"
      },
      {
        ar: "أَمَانَةٌ",
        trans: "Amānah",
        trad: "আমানত",
        sci: "The Custodianship of Free Will & Intellect (নৈতিক পছন্দ ও বিবেক প্রয়োগের অনন্য মহাজাগতিক দায়িত্ব)"
      },
      {
        ar: "مَعْرُوفٌ",
        trans: "Ma'rūf",
        trad: "সৎকাজ / পরিচিত নিয়ম",
        sci: "Universally Recognized Optimal Behavior (সর্বজনবিদিত কল্যাণকর ও সামাজিক সাম্য সৃষ্টিকারী আচরণ)"
      },
      {
        ar: "مُنكَرٌ",
        trans: "Munkar",
        trad: "অসৎকাজ / অপছন্দনীয় কাজ",
        sci: "Cognitively Repulsive & Harmful Anomalies (বিবেক ও সুস্থ সমাজের জন্য ক্ষতিকর ধ্বংসাত্মক আচরণ)"
      },
      {
        ar: "عَدْلٌ / قِسْطٌ",
        trans: "'Adl / Qisṭ",
        trad: "ন্যায়বিচার / সমতা",
        sci: "Exact Proportional Balance & Symmetry (প্রত্যেক সত্তার প্রাপ্য অধিকার ও সিস্টেমিক ভারসাম্য নিশ্চিত করা)"
      }
    ]
  },
  {
    id: "protocols",
    name_bn: "সাইবারনেটিক্স, অপারেটিং প্রটোকল ও আত্মিক সাধনা",
    icon: "🤲",
    terms: [
      {
        ar: "صَلَاةٌ",
        trans: "Ṣalāh",
        trad: "নামাজ / প্রার্থনা",
        sci: "Continuous Resonant Alignment / Systemic Plug-in (পরম সোর্স কোডের সাথে নিয়মিত সংযোগ স্থাপন ও মনস্তাত্ত্বিক রিসেট)"
      },
      {
        ar: "رُكُوعٌ",
        trans: "Rukū'",
        trad: "রুকু করা",
        sci: "Submissive Deference to Universal Law (সত্যের সার্বজনীন কাঠামোর প্রতি নৈতিক ও বৌদ্ধিক বিনম্র অনুকূলতা)"
      },
      {
        ar: "سُجُودٌ",
        trans: "Sujūd",
        trad: "সেজদা করা",
        sci: "Functional Submission & Operational Yielding (মানব প্রজ্ঞার সেবায় প্রকৃতির শক্তির অনুকূল হওয়া / পরম স্রষ্টায় পূর্ণ বিলীনতা)"
      },
      {
        ar: "صَوْمٌ / صِيَامٌ",
        trans: "Ṣawm / Ṣiyām",
        trad: "রোজা রাখা",
        sci: "Metabolic Autophagy & Neuro-Cognitive Inhibition (শারীরিক বিষমুক্তকরণ ও ইচ্ছাশক্তির আত্মনিয়ন্ত্রণমূলক রি-ক্যালিব্রেশন)"
      },
      {
        ar: "زَكَاةٌ",
        trans: "Zakāh",
        trad: "যাকাত / দান",
        sci: "Systemic Economic Entropy Purging & Wealth Recirculation (অর্থনৈতিক বৈষম্য দূর ও সম্পদের প্রবাহে সামাজিক সাম্যাবস্থা অর্জন)"
      },
      {
        ar: "تَسْبِيحٌ",
        trans: "Tasbīḥ",
        trad: "তাসবীহ পাঠ করা",
        sci: "Harmonic Celestial Orbiting / Operating in Resonance (মহাবিশ্বের সৃষ্টির স্ব স্ব প্রোগ্রামড কক্ষপথে সুষমভাবে বিচরণ করা)"
      },
      {
        ar: "تَقْدِيسٌ",
        trans: "Taqdīs",
        trad: "পবিত্রতা ঘোষণা",
        sci: "System Integrity Affirmation / Preserving Zero-Flaw Operations (পরম ব্যবস্থার নিখুঁত ত্রুটিহীনতা নিশ্চিত করা)"
      },
      {
        ar: "حَمْدٌ",
        trans: "Ḥamd",
        trad: "প্রশংসা",
        sci: "Objective Acknowledgment of Flawless Design (মহাজাগতিক সিস্টেমের চরম পরাকাষ্ঠা ও সৌন্দর্যের প্রত্যক্ষ স্বীকৃতি)"
      },
      {
        ar: "جِهَادٌ",
        trans: "Jihād",
        trad: "ধর্মযুদ্ধ / সাধনা",
        sci: "Maximum Energetic Struggle Against Systemic Decay (অজ্ঞতা, অবিচার ও এন্ট্রপির বিরুদ্ধে সর্বাধিক প্রচেষ্টা চালানো)"
      },
      {
        ar: "اسْتِغْفَارٌ",
        trans: "Istighfār",
        trad: "ক্ষমা চাওয়া",
        sci: "System State Debugging & Bug Patching (ত্রুটি স্বীকার করে মানসিক ও আধ্যাত্মিক কোড পুনরায় সংশোধন করা)"
      },
      {
        ar: "تَوْبَةٌ",
        trans: "Tawbah",
        trad: "তওবা করা",
        sci: "Trajectory Vector Reorientation (বিচ্যুত পথ ত্যাগ করে সত্যের মূল অক্ষ বা বেসলাইনে ফিরে আসা)"
      },
      {
        ar: "إِسْلَامٌ",
        trans: "Islām",
        trad: "ইসলাম / আত্মসমর্পণ",
        sci: "Self-Organization into Zero-Resistance Coherence (মহাজাগতিক নিয়মের সাথে নিজের স্বাধীন ইচ্ছার নিখুঁত সমন্বয় সাধন)"
      },
      {
        ar: "إِيمَانٌ",
        trans: "Īmān",
        trad: "ঈমান / বিশ্বাস",
        sci: "Epistemic Security & Verified Trust (যুক্তি ও প্রমাণের ভিত্তিতে অর্জিত অনড় বুদ্ধিবৃত্তিক আস্থা)"
      },
      {
        ar: "إِحْسَانٌ",
        trans: "Iḥsān",
        trad: "এহসান / দয়া",
        sci: "Peak Aesthetic & Functional Excellence (কাজে সর্বোচ্চ দক্ষতা, সৌন্দর্য ও নিখুঁত মানের বহিঃপ্রকাশ)"
      },
      {
        ar: "تَقْوَىٰ",
        trans: "Taqwā",
        trad: "তাকওয়া / খোদাভীতি",
        sci: "Hyper-Vigilant Firewall & Threat Mitigation (ক্ষতিকর সিদ্ধান্ত ও ভুল থেকে আত্মরক্ষার সদা-জাগ্রত প্রটোকল)"
      }
    ]
  },
  {
    id: "entropy",
    name_bn: "সিস্টেম বিশৃঙ্খলা, এন্ট্রপি ও বিচ্যুতি",
    icon: "⚠️",
    terms: [
      {
        ar: "فَسَادٌ",
        trans: "Fasād",
        trad: "দাঙ্গা / বিশৃঙ্খলা",
        sci: "Systemic Ecological & Social Entropy (প্রাকৃতিক বা সামাজিক ভারসাম্য বিনষ্টকারী মারাত্মক বিশৃঙ্খলা)"
      },
      {
        ar: "كُفْرٌ",
        trans: "Kufr",
        trad: "কাফেরি / অবিশ্বাস",
        sci: "Deliberate Truth-Concealment & Rejection Protocol (জানা সত্যকে অহংকারবশত গোপন করা বা সিস্টেম কোড অমান্য করা)"
      },
      {
        ar: "شِرْكٌ",
        trans: "Shirk",
        trad: "শিরক / অংশীবাদ",
        sci: "Architectural Redundancy / Ascribing Secondary Co-Processors (একক মূল কাঠামোর সাথে অপ্রাসঙ্গিক সত্তাকে সমকক্ষ মনে করা)"
      },
      {
        ar: "نِفَاقٌ",
        trans: "Nifāq",
        trad: "কপটতা / মুনাফেকি",
        sci: "Cryptic Dual-State Logic Bug (ভেতরে এক কোড রেখে বাইরে অন্য সিগন্যাল প্রদর্শনের অসঙ্গত আচরণ)"
      },
      {
        ar: "ظُلْمٌ",
        trans: "Ẓulm",
        trad: "অত্যাচার / জুলুম",
        sci: "Severe Displacement of Balance (কোনো উপাদানকে তার সঠিক অবস্থান থেকে বিচ্যুত করে অবিচার সৃষ্টি করা)"
      },
      {
        ar: "إِسْرَافٌ",
        trans: "Isrāf",
        trad: "অপচয় / বাড়াবাড়ি",
        sci: "Thermodynamic & Economic Dissipation (প্রয়োজনীয় সীমার বাইরে সম্পদের অর্থহীন অপচয় ও শক্তির ক্ষয়)"
      },
      {
        ar: "طُغْيَانٌ",
        trans: "Ṭughyān",
        trad: "সীমালঙ্ঘন / অবাধ্যতা",
        sci: "Runaway Power Overdrive / Boundary Violation (ক্ষমতার দম্ভে নির্ধারিত প্রাকৃতিক ও মানবিক সীমানা ভেঙে ফেলা)"
      },
      {
        ar: "رِجْسٌ",
        trans: "Rijs",
        trad: "অপবিত্রতা / নাপাকি",
        sci: "Cognitive & Toxic Accumulation (বিবেক ও চরিত্রের ক্ষতিকর নোংরামি যা যুক্তির অনুপস্থিতিতে মস্তিষ্কে জমে)"
      },
      {
        ar: "ذَنْبٌ",
        trans: "Dhanb",
        trad: "পাপ / গুনাহ",
        sci: "Trailing Entropic Liability (ভুল সিদ্ধান্তের ফলে উৎপন্ন নেতিবাচক দায় বা কর্মফল)"
      },
      {
        ar: "سَيِّئَةٌ",
        trans: "Sayyi'ah",
        trad: "মন্দ কাজ / অমঙ্গল",
        sci: "Degenerative Output (সিস্টেমের সামগ্রিক কল্যাণ ব্যাহতকারী ক্ষতিকর কর্ম)"
      },
      {
        ar: "قَاسِطُونَ",
        trans: "Qāsiṭūn",
        trad: "অন্যায়কারী দল",
        sci: "Deviant Vectors from the Invariant Axis (মূল সত্য থেকে কক্ষচ্যুত ও বিভ্রান্ত সত্তা)"
      },
      {
        ar: "غُرُورٌ",
        trans: "Ghurūr",
        trad: "প্রতারণা / মিথ্যা অহংকার",
        sci: "Cognitive Hallucination / Self-Deceptive Simulation (অস্থায়ী মায়ার জালে বাস্তবতাকে ভুলভাবে ব্যাখ্যা করা)"
      },
      {
        ar: "ضَلَالٌ",
        trans: "Ḍalāl",
        trad: "পথভ্রষ্টতা",
        sci: "Trajectory Divergence / Loss of Signal Lock (সঠিক দিকনির্দেশনার সংকেত হারিয়ে এলোমেলো দিশাহীন হয়ে পড়া)"
      }
    ]
  },
  {
    id: "afterlife",
    name_bn: "মহাজাগতিক পর্যায় রূপান্তর ও পরকাল",
    icon: "🪐",
    terms: [
      {
        ar: "قِيَامَةٌ",
        trans: "Qiyāmah",
        trad: "কেয়ামত / মহাপ্রলয়",
        sci: "The Grand Cosmic Phase Transition & Re-Awakening (স্থান-কালের চরম রূপান্তর ও নতুন মহাজাগতিক ফ্রেমওয়ার্কে পুনরুত্থান)"
      },
      {
        ar: "سَاعَةٌ",
        trans: "Sā'ah",
        trad: "নির্দিষ্ট ক্ষণ",
        sci: "The Critical Threshold Event (মহাজাগতিক ভারসাম্য পতনের সেই অবশ্যম্ভাবী চরম সংকটময় মুহূর্ত)"
      },
      {
        ar: "زَلْزَلَةٌ",
        trans: "Zalzalah",
        trad: "ভূমিকম্প",
        sci: "Planetary Crustal Liquefaction & Seismic Resonances (পৃথিবীর ভূত্বকের চরম শিলাস্তরীয় ভাঙন ও আলোড়ন)"
      },
      {
        ar: "انشِقَاقٌ / انفِطَارٌ",
        trans: "Inshiqāq / Infiṭār",
        trad: "আকাশ বিদীর্ণ হওয়া",
        sci: "Rupture of the Spacetime Continuum & Gravitational Decoupling (মহাজাগতিক স্থান-কালের জ্যামিতিক কাঠামোর ছিঁড়ে যাওয়া)"
      },
      {
        ar: "كُوِّرَتْ",
        trans: "Kuwwirat",
        trad: "সূর্য আলোহীন বা গুটিয়ে নেওয়া",
        sci: "Gravitational Collapse & Thermal Extinction of the Sun (সূর্যের হাইড্রোজেন ফিউশন জ্বালানি শেষ হয়ে সংকুচিত হয়ে যাওয়া)"
      },
      {
        ar: "انتَثَرَتْ",
        trans: "Intatharat",
        trad: "তারকাগুলো ঝরে পড়া",
        sci: "Orbital Chaos & Stellar Decoupling (মহাকর্ষীয় বন্ধন ভেঙে গিয়ে তারাসমূহের মহাকাশে এলোমেলো ছড়িয়ে পড়া)"
      },
      {
        ar: "بُعْثِرَتْ",
        trans: "Bu'thirat",
        trad: "কবরগুলো উল্টে দেওয়া",
        sci: "Reconstruction from Atomic & Genetic Blueprints (মাটিতে মিশে থাকা আণবিক কণাগুলো থেকে মানুষকে পুনর্গঠন করা)"
      },
      {
        ar: "حِسَابٌ",
        trans: "Ḥisāb",
        trad: "হিসাব-নিকাশ",
        sci: "Exhaustive Algorithmic Life-Audit (প্রতিটি কাজের কোয়ান্টাম সংরক্ষণ থেকে পুঙ্খানুপুঙ্খ তথ্য মিলিয়ে দেখা)"
      },
      {
        ar: "كِتَابٌ مَنشُورٌ",
        trans: "Kitābun Manshūr",
        trad: "উন্মুক্ত আমলনামা",
        sci: "Holographic Complete Action Ledger (মানুষের গোটা জীবনের সংরক্ষিত ভিডিও ও চিন্তার সম্পূর্ণ ডিকোডকৃত লগ)"
      },
      {
        ar: "جَنَّةٌ",
        trans: "Jannah",
        trad: "স্বর্গ / জান্নাত",
        sci: "The Optimal High-Entropy-Free Sanctuary (স্থায়ী আনন্দ, অফুরন্ত শক্তি ও পরম আনন্দের নিখুঁত মহাজাগতিক বলয়)"
      },
      {
        ar: "جَهَنَّمُ / نَارٌ",
        trans: "Jahannam / Nār",
        trad: "জাহান্নাম / আগুন",
        sci: "The Thermal Retributive Zone / Maximum Energy-Degradation Sink (বিচ্যুত ও অহংকারী সত্তার আত্মবিনাশী শাস্তি বলয়)"
      },
      {
        ar: "سَقَرٌ",
        trans: "Saqar",
        trad: "সাকার (জাহান্নামের স্তর)",
        sci: "Sub-Atomic Dismantling Reactor (পরমাণুর প্রতিটি কণিকাকে গলিয়ে বিশ্লিষ্ট করে ফেলা চরম শক্তিচুল্লি)"
      },
      {
        ar: "حُطَمَةٌ",
        trans: "Ḥuṭamah",
        trad: "হুতামাহ (চূর্ণকারী আগুন)",
        sci: "Molecular Crushing Matrix (হৃদয়ের অহংকার ও ম্যালওয়্যারকে ভেতর থেকে চূর্ণকারী চরম আক্রোশময় আগুন)"
      },
      {
        ar: "زَقُّومٌ",
        trans: "Zaqqūm",
        trad: "যাক্কুম গাছ",
        sci: "Hyper-Toxic Subversive Element (জাহান্নামের ধ্বংসাত্মক শক্তির জ্বালানি হিসেবে কাজ করা বিষাক্ত উপাদান)"
      },
      {
        ar: "خُلُودٌ",
        trans: "Khulūd",
        trad: "চিরন্তন অবস্থান",
        sci: "Indefinite Asymptotic Time Horizon (মহাজাগতিক সময়ের সমাপ্তিহীন দীর্ঘস্থায়ী অবস্থা)"
      }
    ]
  },
  {
    id: "metaphor",
    name_bn: "বাস্তবতার রূপক, অঙ্গপ্রত্যঙ্গ ও পরম সত্তা",
    icon: "👁️",
    terms: [
      {
        ar: "يَدٌ / أَيْدٍ",
        trans: "Yad / Ayd",
        trad: "হাত / শক্তিসমূহ",
        sci: "Executive Operational Capability & Force (মহাজাগতিক ক্ষমতা, কার্যনির্বাহী নিয়ন্ত্রণ ও পরিচালনা শক্তি)"
      },
      {
        ar: "سَاقٌ",
        trans: "Sāq",
        trad: "পায়ের গোছা",
        sci: "Core Reality Exposure / Structural Gravity (বাস্তবতার চরম তীব্রতা ও লুকায়িত সত্যের উন্মোচিত ভিত্তি)"
      },
      {
        ar: "وَجْهٌ",
        trans: "Wajh",
        trad: "মুখমণ্ডল / চেহারা",
        sci: "Ultimate Orienting Essence & Purpose (অস্তিত্বের পরম লক্ষ্য, মূল সত্তা ও মহাজাগতিক অভিমুখ)"
      },
      {
        ar: "عَيْنٌ / أَعْيُنٌ",
        trans: "'Ayn / A'yun",
        trad: "চোখ / দৃষ্টি",
        sci: "Omnipresent Sensor Network / Real-Time Surveillance (মহাবিশ্বের প্রতিটি কণার সার্বক্ষণিক তত্ত্বাবধান ও অবলোকন)"
      },
      {
        ar: "نَفَخَ فِيهِ مِن رُّوحِهِ",
        trans: "Nafakha fīhi min Rūḥihi",
        trad: "তাঁর রূহ থেকে ফুঁকে দিলেন",
        sci: "Inoculation of the Quantum Meta-Code (জৈব শরীরে সচেতনতা, বিবেক ও স্বাধীন ইচ্ছার প্রোগ্রাম সঞ্চালন)"
      },
      {
        ar: "ذَرَّةٌ",
        trans: "Dharrah",
        trad: "অণু / ক্ষুদ্র ধূলিকণা",
        sci: "The Fundamental Elementary Particle (মহাবিশ্বের সর্বনিম্ন ভৌত কণা বা সাব-অ্যাটোমিক ভর)"
      },
      {
        ar: "صُورٌ",
        trans: "Ṣūr",
        trad: "শিঙা",
        sci: "Universal High-Amplitude Shockwave (সমগ্র মহাবিশ্বের পরমাণুর কম্পন স্তব্ধ ও পুনরায় সক্রিয়কারী ফ্রিকোয়েন্সি)"
      },
      {
        ar: "أَسْمَاءٌ حُسْنَىٰ",
        trans: "Asmā'ul Ḥusnā",
        trad: "আল্লাহর সুন্দর নামসমূহ",
        sci: "The Supreme System Attribute Matrices (পরম সত্তার নিখুঁত, সর্বোত্তম কার্যনির্বাহী বৈশিষ্ট্য ও শক্তির রূপসমূহ)"
      },
      {
        ar: "آدَمُ",
        trans: "Ādam",
        trad: "আদম (প্রথম মানব)",
        sci: "The Sentient Cognitive Human Node / Primordial Consciousness Architecture (মহাজাগতিক মাটির রাসায়নিক উপাদান ও জীবকোষীয় ভিত্তি থেকে বিকশিত চেতনাযুক্ত মানব প্রোটোটাইপ ও জ্ঞানবাহী নোড)"
      },
      {
        ar: "قَدَمٌ / رِجْلٌ",
        trans: "Qadam / Rijl",
        trad: "পা / পদযুগল",
        sci: "Grounding Traction & Concrete Operational Vectors (বাস্তব পদক্ষেপ, কর্মের দৃঢ় ভিত্তি এবং প্রয়োগিক সত্যে স্থির থাকা)"
      }
    ]
  }
];

let totalTermsCount = 0;
categories.forEach(c => totalTermsCount += c.terms.length);
console.log(`Generated dataset with ${categories.length} categories and ${totalTermsCount} curated terms.`);

// Now let's generate the responsive HTML with the interactive scrolling table and live search
function buildHtml() {
  return `
<div class="quran-glossary-wrapper" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans Bengali', sans-serif; color: var(--foreground, #1f2937); line-height: 1.6;">

  <!-- Hero Header Card -->
  <div style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.08) 100%); border: 2px solid rgba(16, 185, 129, 0.3); border-radius: 20px; padding: 28px 24px; margin-bottom: 30px; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
    <div style="display: inline-flex; align-items: center; gap: 8px; background: #10b981; color: #ffffff; padding: 4px 14px; border-radius: 9999px; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
      📖 কুরআনিক ক্যাটাগরি · মাস্টার গ্লোসারি
    </div>
    <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--foreground, #111827); margin: 0 0 10px 0; line-height: 1.35;">
      কুরআনের বৈজ্ঞানিক পরিভাষাকোষ: আক্ষরিক বনাম বিজ্ঞানভিত্তিক শব্দার্থ
    </h1>
    <p style="font-size: 1rem; color: var(--muted-foreground, #4b5563); margin: 0 0 16px 0; line-height: 1.7;">
      সূরা আন-নিসা (৪:৮২)-এর মূলনীতি অনুযায়ী কুরআনে কোনো লজিক্যাল বৈপরীত্য নেই। প্রচলিত রূপকথা ও আক্ষরিক নরত্বারোপমূলক ব্যাখ্যার কারণে যেসব আপাত-অসঙ্গতি তৈরি হয়, আরবী শব্দমূল (Root Analysis) ও আধুনিক বিজ্ঞানভিত্তিক সংজ্ঞার মাধ্যমে সেগুলোর সমাধান নিম্নের ৩-কলামের মাস্টার গ্লোসারিতে সন্নিবেশিত হলো।
    </p>
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; font-size: 0.85rem; color: #047857; font-weight: 600;">
      <span>📊 মোট অন্তর্ভুক্ত পরিভাষা: <strong>${totalTermsCount}টি মৌলিক পরিভাষা</strong></span>
      <span>•</span>
      <span>🔍 লাইভ ইনস্ট্যান্ট সার্চ ও ফিল্টার সুবিধাযুক্ত</span>
      <span>•</span>
      <span>📜 ফিক্সড-হেডার স্ক্রোলিং সিস্টেম</span>
    </div>
  </div>

  <!-- Interactive Control Bar (Search & Category Filters) -->
  <div style="background: var(--card, #ffffff); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 16px; padding: 16px; margin-bottom: 20px; box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
    
    <!-- Search Input -->
    <div style="position: relative; margin-bottom: 12px;">
      <input 
        type="text" 
        id="quranLexSearchInput" 
        placeholder="🔍 আরবী শব্দ, উচ্চারণ (যেমন: Malaikah, Jinn) বা বাংলা অর্থ দিয়ে খুঁজুন..." 
        oninput="
          var q = this.value.toLowerCase().trim();
          var rows = document.querySelectorAll('.lex-row');
          var visibleCount = 0;
          rows.forEach(function(r) {
            var searchData = (r.getAttribute('data-search') || '').toLowerCase();
            var cat = r.getAttribute('data-cat') || '';
            var activeCat = window.activeGlossaryCat || 'all';
            var matchesQuery = !q || searchData.indexOf(q) !== -1;
            var matchesCat = (activeCat === 'all') || (cat === activeCat);
            if (matchesQuery && matchesCat) {
              r.style.display = '';
              visibleCount++;
            } else {
              r.style.display = 'none';
            }
          });
          var countEl = document.getElementById('lexResultCount');
          if (countEl) countEl.innerText = visibleCount + 'টি প্রদর্শিত';
        "
        style="width: 100%; box-sizing: border-box; padding: 12px 18px; border-radius: 12px; border: 2px solid rgba(16, 185, 129, 0.35); font-size: 0.95rem; outline: none; background: var(--background, #ffffff); color: var(--foreground, #111827); transition: border-color 0.2s;"
      />
    </div>

    <!-- Category Filter Buttons -->
    <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
      <span style="font-size: 0.8rem; font-weight: 700; color: var(--muted-foreground, #6b7280); margin-right: 4px;">ফিল্টার:</span>
      <button 
        type="button" 
        onclick="
          window.activeGlossaryCat = 'all';
          document.querySelectorAll('.cat-btn').forEach(function(b){ b.style.background='var(--muted, #f3f4f6)'; b.style.color='var(--foreground, #374151)'; });
          this.style.background='#059669'; this.style.color='#ffffff';
          document.getElementById('quranLexSearchInput').dispatchEvent(new Event('input'));
        "
        class="cat-btn"
        style="border: none; background: #059669; color: #ffffff; padding: 6px 14px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.15s;"
      >
        সকল (${totalTermsCount})
      </button>
      ${categories.map(c => `
      <button 
        type="button" 
        onclick="
          window.activeGlossaryCat = '${c.id}';
          document.querySelectorAll('.cat-btn').forEach(function(b){ b.style.background='var(--muted, #f3f4f6)'; b.style.color='var(--foreground, #374151)'; });
          this.style.background='#059669'; this.style.color='#ffffff';
          document.getElementById('quranLexSearchInput').dispatchEvent(new Event('input'));
        "
        class="cat-btn"
        style="border: none; background: var(--muted, #f3f4f6); color: var(--foreground, #374151); padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.15s;"
      >
        ${c.icon} ${c.name_bn} (${c.terms.length})
      </button>
      `).join('')}
      <span id="lexResultCount" style="margin-left: auto; font-size: 0.82rem; font-weight: 700; color: #059669;">
        ${totalTermsCount}টি প্রদর্শিত
      </span>
    </div>
  </div>

  <!-- Dedicated Scrolling Viewport -->
  <div style="max-height: 720px; overflow-y: auto; overflow-x: auto; border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 16px; background: var(--background, #ffffff); box-shadow: 0 4px 16px rgba(0,0,0,0.03); scroll-behavior: smooth;">
    <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
      <thead style="position: sticky; top: 0; z-index: 25; background-color: #064e3b;">
        <tr>
          <th style="position: sticky; top: 0; z-index: 25; background-color: #064e3b !important; color: #ffffff !important; padding: 16px 18px; border-bottom: 3px solid #059669; font-weight: 700; width: 24%; min-width: 170px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.25);">
            ১. আরবী শব্দ (উচ্চারণ সহ)
          </th>
          <th style="position: sticky; top: 0; z-index: 25; background-color: #064e3b !important; color: #ffffff !important; padding: 16px 18px; border-bottom: 3px solid #059669; font-weight: 700; width: 28%; min-width: 200px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.25);">
            ২. আক্ষরিক / প্রচলিত অর্থ
          </th>
          <th style="position: sticky; top: 0; z-index: 25; background-color: #064e3b !important; color: #ffffff !important; padding: 16px 18px; border-bottom: 3px solid #059669; font-weight: 700; width: 48%; min-width: 320px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.25);">
            ৩. বিজ্ঞানভিত্তিক অর্থ (Scientific Meaning)
          </th>
        </tr>
      </thead>
      <tbody>
        ${categories.map(c => c.terms.map((t, idx) => `
        <tr class="lex-row" data-cat="${c.id}" data-search="${t.ar} ${t.trans} ${t.trad} ${t.sci} ${c.name_bn}" style="border-bottom: 1px solid rgba(0,0,0,0.06); transition: background-color 0.15s;">
          <td style="padding: 14px 18px; vertical-align: top;">
            <div style="font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 1.45rem; font-weight: 700; color: #047857; direction: rtl; text-align: left; line-height: 1.3;">
              ${t.ar}
            </div>
            <div style="font-size: 0.85rem; font-weight: 600; color: #2563eb; margin-top: 4px;">
              ${t.trans}
            </div>
            <div style="display: inline-block; font-size: 0.7rem; background: rgba(16, 185, 129, 0.1); color: #047857; padding: 2px 8px; border-radius: 12px; margin-top: 4px;">
              ${c.icon} ${c.name_bn}
            </div>
          </td>
          <td style="padding: 14px 18px; vertical-align: top; color: var(--foreground, #374151); line-height: 1.6;">
            <span style="display: inline-block; font-size: 0.72rem; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.1); padding: 1px 6px; border-radius: 4px; margin-bottom: 4px;">
              প্রচলিত অর্থ
            </span>
            <div style="font-weight: 500;">
              ${t.trad}
            </div>
          </td>
          <td style="padding: 14px 18px; vertical-align: top; color: var(--foreground, #1f2937); line-height: 1.65; background: rgba(16, 185, 129, 0.015);">
            <span style="display: inline-block; font-size: 0.72rem; font-weight: 700; color: #047857; background: rgba(16, 185, 129, 0.12); padding: 1px 6px; border-radius: 4px; margin-bottom: 4px;">
              বিজ্ঞানভিত্তিক অর্থ
            </span>
            <div style="font-weight: 600; color: #065f46;">
              ${t.sci}
            </div>
          </td>
        </tr>
        `).join('')).join('')}
      </tbody>
    </table>
  </div>

  <!-- Footer Notice Card -->
  <div style="margin-top: 24px; padding: 20px; border-radius: 14px; background: rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.06); font-size: 0.9rem; color: var(--muted-foreground, #6b7280); line-height: 1.7;">
    <p style="margin: 0;">
      📌 <strong>নির্দেশিকা:</strong> উপরের টেবিলে মাউস হুইল বা টাচস্ক্রিনে স্পর্শ করে সম্পূর্ণ তালিকা স্ক্রোল করতে পারবেন। যে কোনো নির্দিষ্ট শব্দ বা ধারণার জন্য অনুসন্ধান বক্সে আরবী, ইংরেজি ট্রান্সলিটারেশন অথবা বাংলা অর্থ টাইপ করুন। এই গ্লোসারির প্রতিটি পরিভাষা সূরা ৪:৮২-এর লজিক্যাল কনসিস্টেন্সি বজায় রেখে কুরআন অন্বেষা ডেটাবেজে নিয়মিত আপডেট করা হচ্ছে।
    </p>
  </div>

</div>
  `;
}

const htmlContent = buildHtml();
fs.writeFileSync('scripts/generated_glossary_content.html', htmlContent, 'utf8');
console.log('Successfully generated HTML content, size:', htmlContent.length, 'bytes');

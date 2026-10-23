const fs = require('fs');
const path = require('path');

// 29 Surahs with Muqatta'at:
// 2, 3, 7, 10, 11, 12, 13, 14, 15, 19, 20, 26, 27, 28, 29, 30, 31, 32, 36, 38, 40, 41, 42, 43, 44, 45, 46, 50, 68

const muqattaatData = {
  // 1. Alif-Lam-Meem (الم) - Surahs 2, 3, 29, 30, 31, 32 (Ayah 1)
  alif_lam_meem: {
    meta_bn: "উৎস-চ্যানেল-আউটপুট প্রোটোকল",
    meta_en: "Source-Channel-Output Protocol",
    bn: "পরম উৎস (আলিফ), ডাটা ট্রান্সমিশন চ্যানেল (লাম) এবং দৃশ্যমান রূপ বা আউটপুট (মীম)—এই তিনটি স্তর নিয়ে গঠিত সুসংগত সিস্টেম কোড।",
    en: "The coherent cosmic system code structured across three core layers: The Absolute Source (Alif), the Data Transmission Channel (Lam), and the Manifest Output / Form (Meem).",
    notes: "الم (আলিফ-লাম-মীম) — উৎস-চ্যানেল-আউটপুট প্রোটোকল: পরম উৎস (আলিফ / The Absolute Source), ডাটা ট্রান্সমিশন চ্যানেল (লাম / The Transmission Channel) এবং দৃশ্যমান রূপ বা আউটপুট (মীম / Manifest Output)—এই ত্রিস্তরীয় সুসংগত মহাজাগতিক মাস্টার কোড।"
  },

  // 2. Alif-Lam-Meem-Sad (المص) - Surah 7 (Ayah 1)
  alif_lam_meem_sad: {
    meta_bn: "উৎস-চ্যানেল-আউটপুট এবং ভারসাম্য ফিল্টার",
    meta_en: "Source-Channel-Output and Parity Filter",
    bn: "পরম উৎস (আলিফ), ট্রান্সমিশন চ্যানেল (লাম) এবং দৃশ্যমান রূপের (মীম) সাথে—অভ্যন্তরীণ ভারসাম্য ও সত্যতা যাচাইয়ের কোর ফিল্টার (সোয়াদ) সম্বলিত সুসংগত সিস্টেম কোড।",
    en: "The integrated system code comprising the Absolute Source (Alif), the Transmission Channel (Lam), and the Manifest Output (Meem)—equipped with the core parity filter for internal balance and truth-verification (Ṣad).",
    notes: "المص (আলিফ-লাম-মীম-সোয়াদ) — উৎস, চ্যানেল, আউটপুট ও ভারসাম্য ফিল্টার: পরম উৎস (আলিফ), ট্রান্সমিশন চ্যানেল (লাম) এবং দৃশ্যমান রূপের (মীম) সাথে অভ্যন্তরীণ সমতা ও সত্যতা যাচাইয়ের কোর ফিল্টার (সোয়াদ / Core Parity Filter)।"
  },

  // 3. Alif-Lam-Ra (الر) - Surahs 10, 11, 12, 14, 15 (Ayah 1)
  alif_lam_ra: {
    10: {
      meta_bn: "উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল",
      meta_en: "Source-Channel and Governance Protocol",
      bn: "আলিফ-লাম-র [উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল: পরম উৎস (আলিফ) এবং ট্রান্সমিশন চ্যানেলের (লাম) মাধ্যমে অবতীর্ণ শাসনশক্তি কোড (র)]—এগুলো পরম প্রজ্ঞাময় ও বিজ্ঞানভিত্তিক মহাজাগতিক কিতাবের আয়াত বা প্যারামিটারসমূহ।",
      en: "Alif-Lam-Ra [Source-Channel and Governance Protocol: Operating from the Absolute Source (Alif) through the Transmission Channel (Lam) as executive cosmic authority (Ra)]—these are the parameters of the Book of profound wisdom.",
      notes: "الر (আলিফ-লাম-র) — পরম উৎস (আলিফ) ও ট্রান্সমিশন চ্যানেল (লাম)-এর মাধ্যমে ডাউনলিংককৃত মহাজাগতিক নিয়ম ও শাসনশক্তি (র / Governance & Authority)।"
    },
    11: {
      meta_bn: "উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল",
      meta_en: "Source-Channel and Governance Protocol",
      bn: "আলিফ-লাম-র [উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল: পরম উৎস (আলিফ) এবং ট্রান্সমিশন চ্যানেলের (লাম) মাধ্যমে অবতীর্ণ শাসনশক্তি কোড (র)]—এটি এমন এক কিতাব যার আয়াতসমূহ সুদৃঢ়ভাবে সুরক্ষিত, অতঃপর পরম প্রজ্ঞাময় ও সর্বজ্ঞ সত্তার পক্ষ থেকে বিশদভাবে বিশ্লেষিত;",
      en: "Alif-Lam-Ra [Source-Channel and Governance Protocol: Downlinked from the Absolute Source (Alif) via the Transmission Channel (Lam) as cosmic governing authority (Ra)]—a Book whose parameters are decisively secured, then systematically detailed from One All-Wise and All-Aware;",
      notes: "الر (আলিফ-লাম-র) — মহাজাগতিক নিয়ম ও ওহীর কম্পনকে নিয়ন্ত্রণকারী শাসনশক্তি (র)।"
    },
    12: {
      meta_bn: "উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল",
      meta_en: "Source-Channel and Governance Protocol",
      bn: "আলিফ-লাম-র [উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল: পরম উৎস (আলিফ) এবং ট্রান্সমিশন চ্যানেলের (লাম) মাধ্যমে অবতীর্ণ শাসনশক্তি কোড (র)]—এগুলো সুস্পষ্ট ও দ্ব্যর্থহীন কিতাবের আয়াতসমূহ।",
      en: "Alif-Lam-Ra [Source-Channel and Governance Protocol: Transmitted from the Absolute Source (Alif) via the Channel (Lam) as governing authority (Ra)]—these are the parameters of the clear and self-evident Book.",
      notes: "الر (আলিফ-লাম-র) — উৎস-চ্যানেল ও শাসনশক্তি ইন্টারফেস।"
    },
    14: {
      meta_bn: "উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল",
      meta_en: "Source-Channel and Governance Protocol",
      bn: "আলিফ-লাম-র [উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল]—এটি এমন এক কিতাব যা আমি তোমার প্রতি নাজিল করেছি, যেন তুমি তাদের প্রতিপালকের অনুমতিক্রমে মানবজাতিকে অন্ধকার থেকে আলোর দিকে এবং মহাপরাক্রমশালী প্রশংসিত সত্তার পথের দিকে বের করে আনতে পারো;",
      en: "Alif-Lam-Ra [Source-Channel and Governance Protocol]—a Book We have downlinked to you that you may lead humankind out of multidimensional darkness into illumination by the leave of their Sustainer, toward the path of the Exalted in Might, the Praiseworthy;",
      notes: "الر (আলিফ-লাম-র) — উৎস-চ্যানেল ও শাসনশক্তি সিস্টেম কোড।"
    },
    15: {
      meta_bn: "উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল",
      meta_en: "Source-Channel and Governance Protocol",
      bn: "আলিফ-লাম-র [উৎস-চ্যানেল এবং শাসনশক্তি প্রোটোকল]—এগুলো মহাজাগতিক কিতাব এবং সুস্পষ্ট ও স্বপ্রকাশিত কুরআনের আয়াতসমূহ।",
      en: "Alif-Lam-Ra [Source-Channel and Governance Protocol]—these are the parameters of the Book and a clear, illuminating Quran.",
      notes: "الر (আলিফ-লাম-র) — শাসনশক্তি প্রোটোকল ও সুস্পষ্ট কিতাব।"
    }
  },

  // 4. Alif-Lam-Meem-Ra (المر) - Surah 13 (Ayah 1)
  alif_lam_meem_ra: {
    meta_bn: "উৎস-চ্যানেল-আউটপুট এবং শাসনশক্তির সমন্বিত লুপ",
    meta_en: "Integrated Loop of Source-Channel-Output and Governance",
    bn: "আলিফ-লাম-মীম-র [উৎস-চ্যানেল-আউটপুট এবং শাসনশক্তির সমন্বিত লুপ: পরম উৎস (আলিফ), ট্রান্সমিশন চ্যানেল (লাম), দৃশ্যমান রূপ (মীম) এবং মহাজাগতিক শাসনশক্তির (র) সমন্বয়ে গঠিত একটি হাইব্রিড ইন্টার-লকিং সিস্টেম কোড]—এগুলো কিতাবের আয়াতসমূহ; আর তোমার রবের পক্ষ থেকে যা তোমার প্রতি অবতীর্ণ হয়েছে তা অভ্রান্ত সত্য, কিন্তু অধিকাংশ মানুষ ঈমান আনে না।",
    en: "Alif-Lam-Meem-Ra [Integrated Loop of Source-Channel-Output and Governance: A hybrid inter-locking system code uniting the Absolute Source (Alif), Transmission Channel (Lam), Manifest Form (Meem), and Cosmic Governance (Ra)]—these are the parameters of the Book; and what is revealed to you from your Sustainer is the ultimate truth, though most of humanity do not attain conviction.",
    notes: "المر (আলিফ-লাম-মীম-র) — উৎস (আলিফ), চ্যানেল (লাম), দৃশ্যমান আউটপুট (মীম) এবং শাসনশক্তি (র)-এর সমন্বিত হাইব্রিড সিস্টেম কোড।"
  },

  // 5. Kaf-Ha-Ya-'Ayn-Sad (كهيعص) - Surah 19 (Ayah 1)
  kaf_ha_ya_ain_sad: {
    meta_bn: "পঞ্চমাত্রিক ডেটা-লক প্রোটোকল",
    meta_en: "Pentametric Data-Lock Protocol",
    bn: "কাফ-হা-ইয়া-আইন-সোয়াদ [সৃষ্টির মূল ফ্রেমওয়ার্ক (কাফ), প্রাণশক্তির প্রকাশ (হা), কার্যকারণ চেইন (ইয়া), পরম পর্যবেক্ষণ (আইন) এবং কোর ভারসাম্যের (সোয়াদ) পঞ্চমাত্রিক ডেটা-লক সিস্টেম কোড]。",
    en: "Kaf-Ha-Ya-'Ayn-Ṣad [The five-dimensional data-lock system code integrating the Foundation Framework of Creation (Kaf), Expression of Vital Energy (Ha), the Causal Chain (Ya), Omnipresent Telemetric Observation ('Ayn), and Core Balance / Parity (Ṣad)].",
    notes: "كهيعص (কাফ-হা-ইয়া-আইন-সোয়াদ) — সৃষ্টির মূল ফ্রেমওয়ার্ক (কাফ), প্রাণশক্তির প্রকাশ (হা), কার্যকারণ চেইন (ইয়া), পরম পর্যবেক্ষণ (আইন) এবং কোর ভারসাম্যের (সোয়াদ) পঞ্চমাত্রিক ডেটা-লক।"
  },

  // 6. Ta-Ha (طه) - Surah 20 (Ayah 1)
  ta_ha: {
    meta_bn: "সুরক্ষিত ডেটা বাউন্ডারি এবং প্রাণশক্তি অ্যাক্টিভেশন Key",
    meta_en: "Protected Data Boundary and Vital Energy Activation Key",
    bn: "ত্বোয়া-হা [বহিরাগত নয়েজ দূর করে ডেটা ধারণ করা (ত্বোয়া) এবং চেতনার মূল প্রাণশক্তিকে ওহীর ফ্রিকোয়েন্সিতে সচল করার (হা) বাইনারি অ্যাক্টিভেশন সিস্টেম কোড]。",
    en: "Ta-Ha [The binary activation system code designed to filter external noise and secure data encapsulation (Ta), while energizing core conscious vitality into resonance with revelation frequency (Ha)].",
    notes: "طه (ত্বোয়া-হা) — সুরক্ষিত ডেটা বাউন্ডারি (ত্বোয়া) এবং প্রাণশক্তি অ্যাক্টিভেশন (হা)।"
  },

  // 7. Ta-Seen-Meem (طسم) - Surahs 26, 28 (Ayah 1)
  ta_seen_meem: {
    meta_bn: "সুরক্ষিত বাউন্ডারি-হাইস্পিড সিগন্যাল-আউটপুট চেইন",
    meta_en: "Protected Boundary-High-Speed Signal-Output Chain",
    bn: "ত্বা-সীন-মীম [সুরক্ষিত বাউন্ডারি (ত্বা), উচ্চ গতির ওহী সিগন্যাল (সীন) এবং তার দৃশ্যমান আউটপুট বা রূপের (মীম) ত্রিমাত্রিক চেইনে সুরক্ষিত সিস্টেম কোড]。",
    en: "Ta-Seen-Meem [The tripartite secure system code comprising a protected firewall boundary (Ta), a high-velocity revelation signal stream (Seen), and its manifest physical output and realization (Meem)].",
    notes: "طسم (ত্বা-সীন-মীম) — সুরক্ষিত বাউন্ডারি (ত্বা), হাইস্পিড সিগন্যাল (সীন) এবং দৃশ্যমান আউটপুট (মীম)।"
  },

  // 8. Ta-Seen (طس) - Surah 27 (Ayah 1)
  ta_seen: {
    meta_bn: "সুরক্ষিত বাউন্ডারি এবং হাইস্পিড সিগন্যাল লুপ",
    meta_en: "Protected Boundary and High-Speed Signal Loop",
    bn: "ত্বা-সীন [সুরক্ষিত বাউন্ডারি এবং হাইস্পিড সিগন্যাল লুপ: সুরক্ষিত ডেটা বাউন্ডারি (ত্বা) এবং উচ্চ গতির ওহী সিগন্যাল ফ্রিকোয়েন্সির (সীন) বাইনারি সিনক্রোনাইজেশন সিস্টেম কোড]—এগুলো কুরআনের এবং সুস্পষ্ট কিতাবের আয়াতসমূহ;",
    en: "Ta-Seen [Protected Boundary and High-Speed Signal Loop: The binary synchronization system code harmonizing an insulated data boundary (Ta) with an ultra-high-velocity revelation signal carrier frequency (Seen)]—these are the verses of the Quran and an illuminating Book;",
    notes: "طس (ত্বা-সীন) — সুরক্ষিত ডেটা বাউন্ডারি (ত্বা) ও হাই-স্পিড ওহী সিগন্যাল (সীন)-এর বাইনারি কোড।"
  },

  // 9. Ya-Seen (يس) - Surah 36 (Ayah 1)
  ya_seen: {
    meta_bn: "চেতনার অ্যাকশন এবং ওহী সিগন্যাল লিঙ্কিং",
    meta_en: "Conscious Agency and Revelation Signal Coupling",
    bn: "ইয়া-সীন [উচ্চ-গতির ওহী সিগন্যাল (সীন) যখন সরাসরি মানুষের অ্যাকশন ও কর্মক্ষেত্রকে সম্বোধন করে (ইয়া)—সেই চেতনার ফ্রিকোয়েন্সি লিঙ্কিং সিস্টেম কোড]。",
    en: "Ya-Seen [The consciousness frequency coupling code activated when the high-velocity revelation signal carrier (Seen) directly addresses and interfaces with conscious human agency and action fields (Ya)].",
    notes: "يس (ইয়া-সীন) — কর্মক্ষেত্র ও চেতনা (ইয়া) এবং হাইস্পিড ওহী সিগন্যাল (সীন)-এর ইন্টারফেস।"
  },

  // 10. Sad (ص) - Surah 38 (Ayah 1)
  sad: {
    meta_bn: "কোর ব্যালেন্সার এবং ডেটা অডিট ফিল্টার",
    meta_en: "Core Balancer and Data Audit Filter",
    bn: "সোয়াদ [কোর ব্যালেন্সার এবং ডেটা অডিট ফিল্টার: ওহীর মাধ্যমে আসা প্রতিটি উপাদানকে সত্যতার কষ্টিপাথরে নিখুঁতভাবে ইকুয়েট বা ব্যালেন্স করার এবং ডেটাবেজকে ত্রুটিমুক্ত রাখার কোর অডিট ফিল্টার কোড]—উপদেশ ও স্মারকপূর্ণ মহাজাগতিক মাস্টার ডেটাবেজ বা কুরআনের শপথ;",
    en: "Ṣad [Core Balancer and Data Audit Filter: The core data-audit filter and systemic balancer engineered to rigorously equate every revelation packet against empirical truth and preserve the database from error]—by the Quran full of cosmic reminders;",
    notes: "ص (সোয়াদ) — সত্যতা যাচাইয়ের কোর ফিল্টার ও ব্যালেন্সার কোড।"
  },

  // 11. Ha-Meem (حم) - Surahs 40, 41, 43, 44, 45, 46 (Ayah 1)
  ha_meem: {
    meta_bn: "সুরক্ষিত ফায়ারওয়াল এবং দৃশ্যমান আউটপুট ইন্টারফেস",
    meta_en: "Secure Firewall and Manifest Output Interface",
    bn: "হা-মীম [সুরক্ষিত ফায়ারওয়াল এবং দৃশ্যমান আউটপুট ইন্টারফেস: পরম সোর্সের অভেদ্য সুরক্ষাকবচ বা ফায়ারওয়াল (হা) এবং তার দৃশ্যমান রূপ বা ফ্রন্ট-এন্ড আউটপুটের (মীম) দ্বিমাত্রিক ইন্টারফেস সিস্টেম কোড]。",
    en: "Ha-Meem [The two-dimensional interface system code uniting the impenetrable protective firewall of the Absolute Source (Ha) with its manifest front-end output and realization (Meem)].",
    notes: "حم (হা-মীম) — অভেদ্য ফায়ারওয়াল (হা) এবং দৃশ্যমান রূপ/আউটপুট (মীম)।"
  },

  // 12. Ha-Meem, 'Ayn-Seen-Qaf (حم عسق) - Surah 42 (Ayahs 1 & 2)
  ha_meem_ain_seen_qaf: {
    1: {
      meta_bn: "সুরক্ষিত ফায়ারওয়াল এবং দৃশ্যমান আউটপুট ইন্টারফেস",
      meta_en: "Secure Firewall and Manifest Output Interface",
      bn: "হা-মীম [সুরক্ষিত ফায়ারওয়াল এবং দৃশ্যমান আউটপুট ইন্টারফেস: পরম সোর্সের অভেদ্য সুরক্ষাকবচ বা ফায়ারওয়াল (হা) এবং তার দৃশ্যমান রূপ বা ফ্রন্ট-এন্ড আউটপুটের (মীম) দ্বিমাত্রিক ইন্টারফেস সিস্টেম কোড]。",
      en: "Ha-Meem [The two-dimensional interface system code uniting the impenetrable protective firewall of the Absolute Source (Ha) with its manifest front-end output and realization (Meem)].",
      notes: "حم (হা-মীম) — অভেদ্য সুরক্ষাকবচ/ফায়ারওয়াল (হা) ও দৃশ্যমান আউটপুট (মীম)।"
    },
    2: {
      meta_bn: "পর্যবেক্ষণ-সিগন্যাল-পাওয়ারগ্রিড ট্রিপল লক",
      meta_en: "Observation-Signal-PowerGrid Triple Lock",
      bn: "আইন-সীন-ক্বাফ [পরম পর্যবেক্ষণ (আইন), হাই-স্পিড ওহী সিগন্যাল (সীন) এবং মহাজাগতিক পাওয়ার গ্রিড নিয়ন্ত্রণের (ক্বাফ) সমন্বিত ত্রিমাত্রিক সিস্টেম কোড]。",
      en: "'Ayn-Seen-Qaf [The integrated three-dimensional system code unifying Omnipresent Observation ('Ayn), High-Speed Revelation Signal (Seen), and Cosmic Power-Grid Control (Qaf)].",
      notes: "عسق (আইন-সীন-ক্বাফ) — পরম পর্যবেক্ষণ (আইন), হাইস্পিড সিগন্যাল (সীন) ও মহাজাগতিক পাওয়ারগ্রিড নিয়ন্ত্রণ (ক্বাফ)।"
    }
  },

  // 13. Qaf (ق) - Surah 50 (Ayah 1)
  qaf: {
    meta_bn: "মহাজাগতিক পাওয়ার গ্রিড এবং চূড়ান্ত নিয়ন্ত্রণ কোর",
    meta_en: "Cosmic Power Grid and Supreme Control Core",
    bn: "ক্বাফ [মহাজাগতিক পাওয়ার গ্রিড এবং চূড়ান্ত নিয়ন্ত্রণ কোর: পুরো ওহী চেইন এবং মহাজাগতিক সিস্টেমকে নিরবচ্ছিন্ন শক্তি সরবরাহকারী এবং কমান্ড এক্সিকিউট করার পরম পাওয়ার গ্রিড ও চূড়ান্ত নিয়ন্ত্রণ কোড]—মহিমান্বিত ও উচ্চ-ক্ষমতাসম্পন্ন কুরআনের শপথ;",
    en: "Qaf [The supreme cosmic power-grid and executive control code providing continuous energetic transmission and command execution across the entire revelation infrastructure]—by the glorious, highly potent Quran;",
    notes: "ق (ক্বাফ) — মহাজাগতিক পাওয়ার গ্রিড ও কমান্ড এক্সিকিউট করার চূড়ান্ত নিয়ন্ত্রণ কোড।"
  },

  // 14. Noon (ن) - Surah 68 (Ayah 1)
  noon: {
    meta_bn: "পরম ডাটা-স্টোরেজ এবং অবিকৃত রাইটিং রিজার্ভার",
    meta_en: "Cosmic Data Storage and Imperishable Recording Reservoir",
    bn: "নূন [পরম ডাটা-স্টোরেজ এবং অবিকৃত রাইটিং রিজার্ভার: ওহীর মাধ্যমে ডাউনলোড হওয়া প্রতিটি কোড ও সমীকরণকে অবিকৃতভাবে ধারণ করার এবং ফাইল করাপশন রোধ করার পরম মহাজাগতিক ডাটা-স্টোরেজ ও কালির রিজার্ভার কোড]—সাক্ষ্য দিচ্ছি কলমের এবং তারা যা কিছু লিপিবদ্ধ করে;",
    en: "Noon [The absolute cosmic data storage and imperishable recording reservoir engineered to retain every downloaded code without data loss and shield against file corruption]—by the pen and what they transcribe and log;",
    notes: "ن (নূন) — পরম মহাজাগতিক ডাটা-স্টোরেজ ও অবিকৃত রাইটিং রিজার্ভার কোড।"
  }
};

// Map each surah to its updater function/data
const surahMap = {
  2: { ayah: 1, ...muqattaatData.alif_lam_meem },
  3: { ayah: 1, ...muqattaatData.alif_lam_meem },
  7: { ayah: 1, ...muqattaatData.alif_lam_meem_sad },
  10: { ayah: 1, ...muqattaatData.alif_lam_ra[10] },
  11: { ayah: 1, ...muqattaatData.alif_lam_ra[11] },
  12: { ayah: 1, ...muqattaatData.alif_lam_ra[12] },
  13: { ayah: 1, ...muqattaatData.alif_lam_meem_ra },
  14: { ayah: 1, ...muqattaatData.alif_lam_ra[14] },
  15: { ayah: 1, ...muqattaatData.alif_lam_ra[15] },
  19: { ayah: 1, ...muqattaatData.kaf_ha_ya_ain_sad },
  20: { ayah: 1, ...muqattaatData.ta_ha },
  26: { ayah: 1, ...muqattaatData.ta_seen_meem },
  27: { ayah: 1, ...muqattaatData.ta_seen },
  28: { ayah: 1, ...muqattaatData.ta_seen_meem },
  29: { ayah: 1, ...muqattaatData.alif_lam_meem },
  30: { ayah: 1, ...muqattaatData.alif_lam_meem },
  31: { ayah: 1, ...muqattaatData.alif_lam_meem },
  32: { ayah: 1, ...muqattaatData.alif_lam_meem },
  36: { ayah: 1, ...muqattaatData.ya_seen },
  38: { ayah: 1, ...muqattaatData.sad },
  40: { ayah: 1, ...muqattaatData.ha_meem },
  41: { ayah: 1, ...muqattaatData.ha_meem },
  42: { multi: true, 1: muqattaatData.ha_meem_ain_seen_qaf[1], 2: muqattaatData.ha_meem_ain_seen_qaf[2] },
  43: { ayah: 1, ...muqattaatData.ha_meem },
  44: { ayah: 1, ...muqattaatData.ha_meem },
  45: { ayah: 1, ...muqattaatData.ha_meem },
  46: { ayah: 1, ...muqattaatData.ha_meem },
  50: { ayah: 1, ...muqattaatData.qaf },
  68: { ayah: 1, ...muqattaatData.noon }
};

const baseDirs = [
  path.resolve(__dirname, '../public/data/quran/surahs'),
  path.resolve(__dirname, '../public/data/quran/surahs/init'),
  path.resolve(__dirname, '../android/app/src/main/assets/data/quran/surahs'),
];

let totalSurahsUpdated = 0;

for (const [surahStr, config] of Object.entries(surahMap)) {
  const sId = parseInt(surahStr, 10);

  for (const baseDir of baseDirs) {
    const filePath = path.join(baseDir, `${sId}.json`);
    if (!fs.existsSync(filePath)) continue;

    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);

    if (config.multi) {
      // Surah 42 has ayahs 1 and 2
      [1, 2].forEach(aNum => {
        const item = data.ayahs.find(a => a.ayah === aNum);
        const c = config[aNum];
        if (item && c) {
          item.modern_translation_bn = c.bn;
          item.modern_translation_en = c.en;
          item.scientific_translation_bn = c.bn;
          item.scientific_translation_en = c.en;
          item.meta_bn = c.meta_bn;
          item.meta_en = c.meta_en;
          if (c.notes) item.lexicon_modern_notes = c.notes;
          if (item.metadata) {
            item.metadata.modern_translation_bn = c.bn;
            item.metadata.modern_translation_en = c.en;
            item.metadata.theme = c.meta_en;
          }
        }
      });
    } else {
      const item = data.ayahs.find(a => a.ayah === config.ayah);
      if (item) {
        item.modern_translation_bn = config.bn;
        item.modern_translation_en = config.en;
        item.scientific_translation_bn = config.bn;
        item.scientific_translation_en = config.en;
        item.meta_bn = config.meta_bn;
        item.meta_en = config.meta_en;
        if (config.notes) item.lexicon_modern_notes = config.notes;
        if (item.metadata) {
          item.metadata.modern_translation_bn = config.bn;
          item.metadata.modern_translation_en = config.en;
          item.metadata.theme = config.meta_en;
        }
      }
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  }
  totalSurahsUpdated++;
}

console.log(`✨ Successfully updated Muqatta'at across all ${totalSurahsUpdated} Surahs in public, init, and Android directories!`);

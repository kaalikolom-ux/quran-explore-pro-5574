const fs = require('fs');
const path = require('path');

const data = {
  121: {
    meta_bn: "টার্মিনাল পজিশনিং ও ব্যাটলফিল্ড গ্রিড কনফিগারেশন",
    meta_en: "Strategic Positioning Protocol & Battle Grid Configuration",
    sci_bn: "আর স্মরণ করো সেই ডেটা-লগ (Data Log)—যখন তুমি সকালের টাইম-উইন্ডোতে (Time-window) তোমার লোকাল হোম-নোড বা পরিবার থেকে বের হয়ে—মুমিন বা ভেরিফাইড ইউজারদের প্রতিরোধমূলক অ্যাকশন কোড বা যুদ্ধের জন্য সুনির্দিষ্ট জ্যামিতিক স্থানাঙ্ক ও ঘাঁটিতে (مَقَاعِدَ لِلْقِتَالِ) Strategic Positioning বা বিন্যস্ত (تُبَوِّئُ) করছিলে; আর Allah প্রতিটি ফ্রিকোয়েন্সির সিগন্যাল রিসিভকারী পরম শ্রোতা এবং প্রতিটি মেমোরি লগ সম্পর্কে সর্বজ্ঞ;",
    sci_en: "And [remember] when you set out at daybreak from your household, strategically deploying the believers to their battle stations for defensive engagement (تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ); and Allah is All-Hearing of every frequency, All-Knowing of every operational state (سَمِيعٌ عَلِيمٌ).",
    lexicon: "تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ — Strategic Positioning in Conflict: ওহুদের প্রান্তরে রাসুলুল্লাহ (সা.) কর্তৃক মুমিনদের সুনির্দিষ্ট রণকৌশলগত ঘাঁটিতে বিন্যস্তকরণ এবং আল্লাহর সর্বজ্ঞ অভিভাবকত্ব।\n\n৪:৮২ লজিক্যাল কনসিস্টেন্সি ও শব্দমূলের সার্বজনীন ফিল্টারে সম্পূর্ণ সামঞ্জস্যপূর্ণ।"
  },
  122: {
    meta_bn: "কগনিটিভ ভালনারেবিলিটি ও সোর্স প্রোটেকশন ব্যাকআপ",
    meta_en: "Cognitive Vulnerability & Divine Protection Backup",
    sci_bn: "যখন বাহ্যিক হাই-লোডের মুখে তোমাদের মেইন গ্রিডের দুটি নির্দিষ্ট সাব-গ্রুপ বা দল (طَّائِفَةَانِ) তীব্র মনস্তাত্ত্বিক চাপ ও সাহসহীনতার এরর বা বালাই (أَن تَفْشَلَا) রান করতে উপক্রম হয়েছিল, অথচ Allah-ই ছিলেন ব্যাক-এন্ডে তাদের প্রধান সিকিউরিটি ডাটা-প্রটেক্টর বা রুট অভিভাবক; আর ভেরিফাইড ইউজার বা মুমিনদের উচিত কেবল আল্লাহর পরম সোর্স কোডের কেন্দ্রীয় ফায়ারওয়ালেই নিজেদের সম্পূর্ণ ডেটা-ডিপেন্ডেন্সি বা ভরসা (فَلْيَتَوَكَّلِ) লক রাখা;",
    sci_en: "When two factions among you were on the verge of losing heart and faltering (أَن تَفْشَلَا), yet Allah was their true Protector and Ally (وَاللَّهُ وَلِيُّهُمَا); and upon Allah alone should the believers place their unwavering trust and reliance (فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ).",
    lexicon: "إِذْ هَمَّت طَّائِفَةَانِ مِنكُمْ أَن تَفْشَلَا وَاللَّهُ وَلِيُّهُمَا — Overcoming Internal Vulnerability: সংকটের মুখে অন্তরের দুর্বলতা কাটিয়ে একমাত্র আল্লাহর ওপর তাওয়াক্কুল ও অবিচল থাকার নির্দেশ।"
  },
  123: {
    meta_bn: "লো-রিসোর্স স্ট্যাবল সিমুলেশন: বদর অডিট",
    meta_en: "Asymmetric Victory at Badr & Gratitude Framework",
    sci_bn: "আর নিশ্চয়ই Allah বদর নামক জ্যামিতিক নোডে তোমাদের চূড়ান্ত সিস্টেম সাপোর্ট ও বুস্টিং ডেটা (نَصَرَكُمُ) সরবরাহ করেছিলেন—যখন তোমাদের টোটাল রিসোর্স ভলিউম ও ফিজিক্যাল ক্যাপাসিটি ছিল অত্যন্ত কম ও দুর্বল (أَذِلَّةٌ)। অতএব তোমরা মহাজাগতিক আদি সোর্স কোডের বাউন্ডারি মেনে চলো (তাকওয়া অবলম্বন করো), যাতে তোমরা এই সিস্টেম কোডের পজিটিভ অপ্টিমাইজেশন ও সর্বোচ্চ আউটপুট (تَشْكُرُونَ) নিশ্চিত করতে পারো;",
    sci_en: "And Allah had already granted you decisive victory at Badr when you were vastly outnumbered and material resources were scarce (وَأَنتُمْ أَذِلَّةٌ); so maintain conscious reverence and obedience to Allah (فَاتَّقُوا اللَّهَ) that you may be truly grateful.",
    lexicon: "وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ — Decisive Asymmetric Triumph: বদর যুদ্ধে সীমিত সৈন্য ও রসদ সত্ত্বেও ঐশী সাহায্যে অর্জিত ঐতিহাসিক বিজয়ের স্মৃতিচারণ ও শোকরগুজারি।"
  },
  124: {
    meta_bn: "অদৃশ্য এনার্জি ভেক্টর ও ফেরেশতা ডাউনলিংক প্রটোকল",
    meta_en: "Angelic Reinforcement Transmission",
    sci_bn: "যখন তুমি ভেরিফাইড ইউজারদের ওওএসে আত্মবিশ্বাসের বুস্টিং ডাটা পাস করে বলছিলে—‘তোমাদের ওওএসের জন্য কি এটি গাণিতিকভাবে যথেষ্ট নয় যে—তোমাদের সিস্টেম আর্কিটেক্ট বা প্রতিপালক (رَبُّكُم) সরাসরি উচ্চ ডাইমেনশন থেকে তিন হাজার সুনির্দিষ্টভাবে ডেপ্লয়কৃত ও নাজিলকৃত স্বয়ংক্রিয় কসমিক ফোর্স বা মালাইকা (الْمَلَائِكَةِ مُنزَلِينَ) ইনজেক্ট করে তোমাদের এনার্জি ব্যাকআপের প্রবাহ (يُمِدَّكُمْ) বাড়িয়ে দেবেন?’",
    sci_en: "When you said to the believers: 'Is it not sufficient for you that your Sustainer should reinforce you with three thousand descending dynamic forces [angels] downlinked for support (بِثَلَاثَةِ آلَافٍ مِّنَ الْمَلَائِكَةِ مُنزَلِينَ)?'",
    lexicon: "أَلَن يَكْفِيَكُمْ أَن يُمِدَّكُمْ رَبُّكُم بِثَلَاথَةِ آلَافٍ مِّنَ الْمَلَائِكَةِ — Angelic Reinforcement: মুমিনদের আত্মবিশ্বাস জোরদারে তিন হাজার ফেরেশতা অবতরণ করিয়ে সাহায্যের ঐশী প্রতিশ্রুতি।"
  },
  125: {
    meta_bn: "হাই-রেজিলিয়েন্স এবং ব্র্যান্ডেড কসমিক ফোর্স মোবিলাইজেশন",
    meta_en: "Contingent Escalation: Distinctively Marked Angelic Forces",
    sci_bn: "অবশ্যই (লজিক্যাল লুপ সচল)! তোমরা যদি তোমাদের ওওএসে সর্বোচ্চ Systemic Resilience (অবিচল স্থায়িত্ব বা বাফারিং ক্ষমতা) সচল রাখো এবং বাউন্ডারি কোড মেনে চলো (তাকওয়া অবলম্বন করো), আর প্রতিপক্ষ ম্যালওয়্যার বাহিনী যদি এই মুহূর্তেই চরম হাই-স্পিড ইমপ্যাক্ট বা অতর্কিত আক্রমণে (مِّن فَوْرِهِمْ هَٰذَا) তোমাদের ওপর চড়াও হয়—তবে তোমাদের প্রতিপালক সুনির্দিষ্ট সিগন্যাল ও স্ট্র্যাটেজিক মার্কারযুক্ত চিহ্নিত পাঁচ হাজার কসমিক ফোর্স বা স্পেশাল মালাইকা (الْمَلَائِكَةِ مُسَوِّمِينَ) ডাউনলিংক করে তোমাদের নেটওয়ার্কের কম্ব্যাট এনার্জি বহুগুণ বুস্ট করে দেবেন;",
    sci_en: "Yea! If you persevere with steadfast resilience and maintain righteous boundary vigilance (تَصْبِرُوا وَتَتَّقُوا), and the enemy advances upon you in a sudden, concentrated onslaught (مِّن فَوْرِهِمْ هَٰذَا), your Sustainer will reinforce you with five thousand specially marked angelic forces (بِخَمْسَةِ آلَافٍ مِّنَ الْمَلَائِكَةِ مُسَوِّمِينَ).",
    lexicon: "بِخَمْسَةِ آلَافٍ مِّنَ الْمَلَائِكَةِ مُسَوِّمِينَ — Marked Angelic Force Deployment: ছবর ও তাকওয়ার শর্তে অতর্কিত আক্রমণের মুখে পাঁচ হাজার চিহ্নিত ফেরেশতা দিয়ে বিজয়ের গ্যারান্টি।"
  },
  126: {
    meta_bn: "সাইকো-কোয়ান্টাম স্ট্যাবিলাইজার ও পরম সোর্স কোড",
    meta_en: "Psychological Reassurance & The Sovereign Source of Victory",
    sci_bn: "আর Allah এই অদৃশ্য কসমিক ফোর্সের ডেপ্লয়মেন্টকে অন্য কোনো কারণে সেট করেননি—কেবলমাত্র তোমাদের ওওএসে এক মেগা-পজিটিভ আউটপুট বা সুসংবাদ (بُشْرَىٰ) দেওয়ার জন্য এবং যাতে এর সিগন্যাল ভাইব্রেশনের মাধ্যমে তোমাদের মূল চিন্তা প্রসেসিং সেন্টার বা হৃদয়গুলোর (قُلُوبُكُم) নিউরাল নেটওয়ার্কে পরম লজিক্যাল প্রশান্তি ও হাই-স্ট্যাবিলিটি তৈরি হয়; আর পুরো কসমিক ম্যাট্রিক্সে চূড়ান্ত সিস্টেম বুস্টিং বা আসল সাহায্য (النَّصْرُ) একমাত্র সুপ্রীমিক সোর্স—তথা পরাক্রমশালী সুপ্রীমিক রেগুলেটর ও পরম সিস্টেম ডিজাইনার Allah-এর কেন্দ্রীয় সার্ভার থেকেই ডাউনলিংক হয়;",
    sci_en: "And Allah made it not except as glad tidings for you and that your hearts might be reassured and stabilized thereby (وَلِتَطْمَئِنَّ قُلُوبُكُم بِهِ); and ultimate victory comes from none other than Allah, the Almighty, the All-Wise (الْعَزِيزِ الْحَكِيمِ).",
    lexicon: "وَمَا جَعَلَهُ اللَّهُ إِلَّا بُشْرَىٰ لَكُمْ وَلِتَطْمَئِنَّ قُلُوبُكُم بِهِ — Psychological Solace & True Origin of Help: ফেরেশতাদের অবতরণ মূলত অন্তরের প্রশান্তির জন্য সুসংবাদ; প্রকৃত বিজয় কেবল পরাক্রমশালী ও প্রজ্ঞাময় আল্লাহর পক্ষ থেকেই আসে।"
  },
  127: {
    meta_bn: "ম্যালওয়্যার নোড ট্রিম ও ডেস্ট্রাকশন লুপ",
    meta_en: "Decisive Subjugation & Routing of the Hostile Node",
    sci_bn: "এটি এজন্যই এক্সিকিউট করা হয়—যাতে সত্যের লাইভ সিগন্যাল ব্লককারী Kafir বাহিনীর একটি সুনির্দিষ্ট ফ্রন্ট-এন্ড টার্মিনাল বা বড় অংশকে সিস্টেম থেকে চিরতরে কর্তন বা ট্রিম (لِيَقْطَعَ طَرَفًا) করে দেওয়া যায় অথবা তাদের পুরো হ্যাকিং ড্রাইভকে এমনভাবে সাপ্রেস বা লাঞ্ছিত (يَكْبِتَهُمْ) করা যায়—যার ফলে তারা সম্পূর্ণ মেমোরি ক্র্যাশ ও চরম ব্যর্থ দেউলিয়া নোড (خَائِبِينَ) হিসেবে নিজেদের ওল্ড ব্যাক-ট্র্যাক লুপে ফিরে যেতে বাধ্য হয়।",
    sci_en: "That He might sever a prominent flank of those who disbelieve (لِيَقْطَعَ طَرَفًا مِّنَ الَّذِينَ كَفَرُوا) or suppress and subdue them entirely (أَوْ يَكْبِتَهُمْ), so that they retreat frustrated and completely crushed in defeat (فَيَنقَلِبُوا خَائِبِينَ).",
    lexicon: "لِيَقْطَعَ طَرَفًا مِّنَ الَّذِينَ كَفَرُوا أَوْ يَكْبِتَهُمْ — Strategic Neutralization: সত্যের শত্রুদের একটি প্রধান অংশের ক্ষমতা খর্ব করা বা তাদের চরম হতাশায় পর্যুদস্ত করে বিতাড়িত করা।"
  },
  128: {
    meta_bn: "ফ্রি-উইল ফিল্টারিং ও সুপ্রীম জুডিশিয়াল এক্সেস",
    meta_en: "Sovereign Divine Prerogative",
    sci_bn: "এই চূড়ান্ত জুডিশিয়াল রেগুলেশন বা সিদ্ধান্তের (الْأَمْرِ) কোরে তোমার এই রিসিভার ইন্টারফেসের বিন্দুমাত্র কোনো পার্সোনাল রাইট এক্সেস বা এখতিয়ার (لَيْسَ لَكَ... شَيْءٌ) নেই; এটি সম্পূর্ণ কেন্দ্রীয় সোর্সের অ্যালগরিদমে রান হবে—হয় তিনি তাদের সিস্টেমে রিকভারি বা তাওবা (يَتُوبَ عَلَيْهِمْ) মোড এক্টিভেট করবেন অথবা তাদের ওওএসে তীব্র এনার্জি-ডিসরপশন বা আজাবের ফিল্টার রান করাবেন, কারণ গাণিতিকভাবে তারা বাউন্ডারি ব্রেক করা চরম জালেম নোড।",
    sci_en: "Not for you is any decision in the overarching matter (لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ)—whether He turns to them in guided repentance (أَوْ يَتُوبَ عَلَيْهِمْ) or subjects them to disciplinary retribution; for indeed they are willful transgressors (ظَالِمُونَ).",
    lexicon: "لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ — Exclusive Divine Sovereignty: হেদায়াত ও শাস্তির বিষয়ে চূড়ান্ত সিদ্ধান্তের ক্ষমতা কেবল আল্লাহর; বান্দা বা রাসুলের এতে কোনো ব্যক্তিগত কর্তৃত্ব নেই।"
  },
  129: {
    meta_bn: "সার্বভৌম ক্ষমতা ও করুণার ভারসাম্য",
    meta_en: "Absolute Cosmic Domain: Forgiveness & Governance",
    sci_bn: "আর উচ্চ মহাজাগতিক স্তরবিন্যাস (السَّمَاوَاتِ) এবং এই ভৌত জগত বা পৃথিবীর (الْأَرْضِ) প্রতিটি সাব-অ্যাটমিক কণা ও ডাইমেনশন একমাত্র Allah-এর কেন্দ্রীয় সিস্টেমের আর্কিটেকচার; তিনি তাঁর ইউনিভার্সাল অপারেটিং সিস্টেমের নিয়মে যে নোড বা ইউজারকে ইচ্ছা—তার ওওএসের ডিফল্ট ত্রুটি মোচন বা ক্ষমা (يَغْفِرُ) করেন এবং যাকে ইচ্ছা তাঁর সিস্টেমিক ফিল্টারে তীব্র শাস্তি বা আজাব দেন; আর Allah হলেন স্বয়ংক্রিয় ত্রুটি মোচনকারী পরম ক্ষমাশীল এবং বিশেষায়িত ভারসাম্য রক্ষাকারী পরম দাতা।",
    sci_en: "And to Allah belongs whatever exists within the cosmic layers of the heavens and across the Earth; He forgives whom He wills and punishes whom He wills; and Allah is All-Forgiving (غَفُورٌ), Boundlessly Merciful (رَّحِيمٌ).",
    lexicon: "يَغْفِرُ لِمَن يَشَاءُ وَيُعَذِّبُ مَن يَشَاءُ — Sovereign Prerogative of Justice & Mercy: আকাশ ও জমিনের একচ্ছত্র মালিকানায় আল্লাহর প্রজ্ঞাময় ক্ষমা ও ন্যায়পরায়ণ ইনসাফের নিখুঁত বিধান।"
  },
  130: {
    meta_bn: "সুদের চক্রবৃদ্ধি এন্ট্রপি ও ম্যাক্রো-ইকোনমিক ভাইরাস লক",
    meta_en: "Prohibition of Compound Usury & Systemic Prosperity",
    sci_bn: "হে ভেরিফাইড ও রেজিস্টার্ড ইউজারগণ (آمَنُوا)! তোমরা সমাজে কোনো বাস্তব প্রোডাক্টিভ ভ্যালু জেনারেট না করে—কেবলমাত্র সময়ের ফ্রেমে কাগজের বা ডিজিটাল সংখ্যার কৃত্রিম জ্যামিতিক বৃদ্ধি বা চক্রবৃদ্ধি হারে (أَضْعَافًا مُّضَاعَفَةً) সুদের মেগা-এন্ট্রপি লুপ বা ‘রিবা’ (الرِّبَا) গ্রাস বা কুক্ষিগত করো না; আর তোমরা মহাজাগতিক আদি সোর্স কোডের বাউন্ডারি কোড ও প্রটোকল সিকিউরিটি কঠোরভাবে মেনে চলো (তাকওয়া অবলম্বন করো), যাতে তোমরা তোমাদের সামষ্টিক সামাজিক ও অর্থনৈতিক সিস্টেমকে সর্বোচ্চ মাত্রায় সচল ও চিরস্থায়ী এন্ট্রপি-মুক্ত বা সফল (تُفْلِحُونَ) রাখতে পারো [৪,৫]।",
    sci_en: "O you who have attained faith! Do not consume usury, doubling and multiplying it compounding over time (أَضْعَافًا مُّضَاعَفَةً); and observe conscious reverent vigilance toward Allah that you may attain enduring systemic prosperity and success (تُفْلِحُونَ).",
    lexicon: "لَا تَأْكُلُوا الرِّبَا أَضْعَافًا مُّضَاعَفَةً ۖ وَاتَّقُوا اللَّهَ — Absolute Prohibition of Usury (Riba): চক্রবৃদ্ধি হারে সুদ খাওয়ার তীব্র অর্থনৈতিক শোষণ বন্ধের কঠোর নির্দেশ এবং আত্মিক ও সামাজিক সমৃদ্ধির জন্য তাকওয়ার অপরিহার্যতা।"
  }
};

const targetFiles = [
  path.join(__dirname, '..', 'public', 'data', 'quran', 'surahs', '3.json'),
  path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'data', 'quran', 'surahs', '3.json')
];

for (const filePath of targetFiles) {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    continue;
  }
  const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let updatedCount = 0;

  for (const a of content.ayahs) {
    if (data[a.ayah]) {
      const item = data[a.ayah];
      a.meta_bn = item.meta_bn;
      a.meta_en = item.meta_en;
      a.scientific_translation_bn = item.sci_bn;
      a.scientific_translation_en = item.sci_en;
      a.lexicon_modern_notes = item.lexicon;
      // Ensure modern fields remain empty strings to avoid duplicate boxes in the UI
      a.modern_translation_bn = "";
      a.modern_translation_en = "";
      updatedCount++;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');
  console.log(`Updated ${updatedCount} ayahs in ${filePath}`);
}

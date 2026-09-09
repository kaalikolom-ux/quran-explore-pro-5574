const fs = require('fs');
const path = require('path');

function updateSurah(surahNum, updates) {
  const filePath = path.join(__dirname, `../public/data/quran/surahs/${surahNum}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let count = 0;
  data.ayahs.forEach(a => {
    if (updates[a.ayah]) {
      const u = updates[a.ayah];
      a.modern_translation_bn = u.bn;
      a.modern_translation_en = u.en;
      if (u.lexicon) a.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.core_meaning_bn = u.core_bn;
      if (u.core_en) a.core_meaning_en = u.core_en;
      if (!a.metadata) a.metadata = {};
      a.metadata.consistency_4_82 = true;
      if (u.lexicon) a.metadata.lexicon_modern_notes = u.lexicon;
      if (u.core_bn) a.metadata.core_meaning_bn = u.core_bn;
      if (u.core_en) a.metadata.core_meaning_en = u.core_en;
      count++;
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Surah ${surahNum}: successfully updated ${count} ayahs.`);
}

// ==========================================
// Surah 76: Al-Insan (31 ayahs)
// ==========================================
const s76 = {
  1: {
    bn: "মানুষের ওপর কি মহাকালের এমন এক সুদীর্ঘ সময়কাল অতিক্রান্ত হয়নি যখন সে উল্লেখ করার মতো কোনো উল্লেখযোগ্য সত্তাই ছিল না (হাল আতা- ‘অালাল ইনসা-নি হীনুম মিনাদ-দাহরি লাম ইয়াকুন শাই'আম মাযকূরা- - hal atā ‘ala l-insāni ḥīnum mina d-dahri lam yakun shay’am madhkūrā)?",
    en: "Has there not elapsed over the human being an immense epoch of cosmic time when he was not a mentionable entity whatsoever (ḥīnum mina d-dahri lam yakun shay’am madhkūrā)?",
    lexicon: "حِينٌ مِّنَ الدَّهْرِ: the billions of years of cosmic and pre-biological history preceding the emergence of conscious human observers; شَيْئًا مَّذْكُورًا: not yet an actualized or named conscious species.",
    core_bn: "মানুষের ওপর কালের এমন এক সময় অতিবাহিত হয়েছিল যখন সে উল্লেখ করার মতো কিছুই ছিল না?",
    core_en: "Has there [not] come upon man a period of time when he was not a thing [even] mentioned?"
  },
  2: {
    bn: "নিশ্চয়ই আমরা মানুষকে সৃষ্টি করেছি মিশ্রিত শুক্র ও ডিম্বাণুর সংমিশ্রিত শুক্রবিন্দু থেকে (ইন্না- খালাক্বনাল ইনসা-না মিন নুতফাতিন আমশা-জিন - innā khalaqna l-insāna min nuṭfatin amshāj), যাতে আমরা তাকে পরীক্ষা করতে পারি (নাবতালীহি - nabtalīh); অতঃপর আমরা তাকে করেছি শ্রবণকারী ও দর্শনেন্দ্রিয়ের অধিকারী এক সচেতন সত্তা (ফাজা‘আলনা-হু সামী‘আম বাসীরা- - fa-ja‘alnāhu samī‘am baṣīrā)।",
    en: "Indeed, We created the human being from a composite, hybridized gametic zygote (nuṭfatin amshāj) to test him with conscious agency; so We endowed him with acute hearing and penetrating sight (samī‘am baṣīrā).",
    lexicon: "نُّطْفَةٍ أَمْشَاجٍ: the fertilization of the ovum by the sperm cell forming a diploid zygote; نَبْتَلِيهِ: existential diagnostic design testing moral choices; سَمِيعًا بَصِيرًا: perceptual cognitive faculties for evaluating evidence.",
    core_bn: "আমি মানুষকে মিশ্রিত শুক্রবিন্দু থেকে সৃষ্টি করেছি যাতে পরীক্ষা করতে পারি; অতঃপর তাকে শ্রবণকারী ও দর্শনকারী বানিয়েছি।",
    core_en: "Indeed, We created man from a sperm-drop mixture that We may try him; and We made him hearing and seeing."
  },
  3: {
    bn: "নিশ্চয়ই আমরা তাকে সঠিক পথ প্রদর্শন করেছি (ইন্না- হাদাইনা-হুস-সাবীলা - innā hadaynāhu s-sabīl), হয় সে কৃতজ্ঞ ও আনুগত্যশীল হবে, না হয় চরম অকৃতজ্ঞ ও সত্য অস্বীকারকারী হবে (ইম্মা- শা-কিরাঁও ওয়া ইম্মা- কাফূরা- - immā shākiraw wa-immā kafūrā)।",
    en: "Indeed, We guided him to the clear pathway of truth (hadaynāhu s-sabīl), whether he chooses to be grateful and aligned, or ungrateful and a persistent denier (immā shākiraw wa-immā kafūrā).",
    lexicon: "هَدَيْنَاهُ السَّبِيلَ: innate moral conscience (fitrah), rational intellect, and divine revelation; شَاكِرًا / كَفُورًا: the fundamental binary of human volitional response.",
    core_bn: "আমি তাকে পথ দেখিয়েছি; হয় সে কৃতজ্ঞ হবে, না হয় অকৃতজ্ঞ হবে।",
    core_en: "Indeed, We guided him to the way, be he grateful or be he ungrateful."
  },
  4: {
    bn: "নিশ্চয়ই আমরা সত্য অস্বীকারকারীদের জন্য প্রস্তুত করে রেখেছি লৌহশৃংখল, গলদেশবন্ধনী এবং লেলিহান প্রজ্বলিত অগ্নিশিখা (ইন্না- আ‘তাদনা- লিলকা-ফিরীনা সালা-সিলা ওয়া আগলা-লাঁও ওয়া সা‘ঈরা- - innā a‘tadnā lil-kāfirīna salāsila wa-aghlālaw wa-sa‘īrā)।",
    en: "Indeed, We have prepared for the truth-deniers heavy chains, restraining collars, and a blazing inferno (salāsila wa-aghlālaw wa-sa‘īrā).",
    lexicon: "سَلَاسِلَ وَأَغْلَالًا: physical and metaphysical immobilization constraining chaotic rebellion.",
    core_bn: "কাফিরদের জন্য আমি প্রস্তুত রেখেছি শিকল, বেড়ি ও প্রজ্বলিত আগুন।",
    core_en: "Indeed, We have prepared for the disbelievers chains and shackles and a blaze."
  },
  5: {
    bn: "নিশ্চয়ই সৎকর্মশীল পুণ্যবানরা এমন এক পানপাত্র থেকে পান করবে যার মিশ্রণ হবে সুগন্ধিময় শীতল কর্পূর (ইন্নাল আবরা-রা ইয়্যাশরাবূনা মিন কা'সিন কা-না মিযা-জুহা- কা-ফূরা- - inna l-abrāra yashrabūna min ka’sin kāna mizājuhā kāfūrā),",
    en: "Indeed, the genuinely righteous will drink from a cup of celestial nectar blended with refreshing, purifying camphor (kāfūrā),",
    lexicon: "الْأَبْرَارَ: the ethically perfected, altruistic servants of truth; مِزَاجُهَا كَافُورًا: aromatic, cooling, and invigorating biochemical infusion.",
    core_bn: "নিশ্চয়ই সৎকর্মশীলরা পান করবে এমন পানপাত্র থেকে যার মিশ্রণ হবে কর্পূর,",
    core_en: "Indeed, the righteous will drink from a cup [of wine] whose mixture is of Kafur,"
  },
  6: {
    bn: "এমন এক প্রবহমান ঝরনা যা থেকে আল্লাহর একান্ত অনুগত বান্দারা পান করবে ( ‘আইনাইঁ ইয়্যাশরাবু বিহা- ‘ইবা-দুল্লা-হি - ‘aynay yashrabu bihā ‘ibādullāh), তারা নিজেদের ইচ্ছানুযায়ী যেখানে ইচ্ছা সেখানে তা সহজেই প্রবাহিত করবে (ইউফাজ্জিরূনাহা- তাফজীরা- - yufajjirūnahā tafjīrā)।",
    en: "A gushing spring whereof the devoted servants of Allah drink (‘aynay yashrabu bihā ‘ibādullāh), causing it to flow forth abundantly wherever they choose (yufajjirūnahā tafjīrā).",
    lexicon: "يُفَجِّرُونَهَا تَفْجِيرًا: effortless dynamic channeling of crystalline water reserves in paradise.",
    core_bn: "এক ঝরনা যা থেকে আল্লাহর বান্দারা পান করবে এবং ইচ্ছামতো তা প্রবাহিত করবে।",
    core_en: "A spring of which the [righteous] servants of Allah will drink; they will make it gush forth in force and abundance."
  },
  7: {
    bn: "তারা তাদের মানত ও সামাজিক অঙ্গীকারসমূহ পূর্ণ করে (ইউফূনা বিননাযরি - yūfūna bin-nadhr) এবং এমন এক সংকটময় দিবসকে ভয় করে যার ভয়াবহ বিপর্যয় হবে চারদিকে পরিব্যপ্ত ও সুদূরপ্রসারী (ওয়া ইয়াকা-ফূনা ইয়াওমান কা-না শাররুহূ মুসতাত্বীরা- - wa-yakhāfūna yawman kāna sharruhū mustaṭīrā);",
    en: "They conscientiously fulfill their sacred vows and ethical commitments (yūfūna bin-nadhr), and revere a Day whose catastrophic peril is widespread and pervasive (mustaṭīrā);",
    lexicon: "يُوفُونَ بِالنَّذْرِ: rigorous fidelity to self-imposed and divine ethical covenants; مُسْتَطِيرًا: universally dispersing and permeating all boundaries.",
    core_bn: "তারা মানত পূর্ণ করে এবং এমন এক দিনকে ভয় করে যার সংকট হবে সর্বত্র পরিব্যাপ্ত;",
    core_en: "They [are those who] fulfill [their] vows and fear a Day whose evil will be widespread."
  },
  8: {
    bn: "এবং তারা খাদ্যের প্রতি নিজের চরম চাহিদা থাকা সত্ত্বেও ভালোবেসে খাদ্য দান করে নিঃস্ব মিসকীন, এতিম ও যুদ্ধবন্দীদের (ওয়া ইউত্ব‘ইমূনাত্ব-ত্বা‘অা-মা ‘অালা- হুব্বিহী মিসকীনাঁও ওয়া ইয়াতীমাঁও ওয়া আসীরা- - wa-yuṭ‘imūna ṭ-ṭa‘āma ‘alā ḥubbihī miskīnaw wa-yatīmaw wa-asīrā),",
    en: "And they give food out of sincere love for Him to the destitute pauper, the vulnerable orphan, and the bound captive (miskīnaw wa-yatīmaw wa-asīrā),",
    lexicon: "عَلَىٰ حُبِّهِ: spending resources despite personal attachment or scarcity; مِسْكِينًا وَيَتِيمًا وَأَسِيرًا: institutionalized humanitarian empathy directed toward the most marginalized.",
    core_bn: "এবং তারা খাদ্যের প্রতি আগ্রহ থাকা সত্ত্বেও মিসকীন, এতিম ও বন্দীদের আহার করায়;",
    core_en: "And they give food in spite of love for it to the needy, the orphan, and the captive,"
  },
  9: {
    bn: "তারা অন্তরে বলে: ‘আমরা কেবল আল্লাহর সন্তুষ্টির উদ্দেশ্যে তোমাদের আহার দান করছি (ইন্নামা- নুত্ব‘ইমুকুম লিওয়াজহিল্লা-হি - innamā nuṭ‘imukum li-wajhillāh); আমরা তোমাদের কাছ থেকে কোনো বৈষয়িক প্রতিদান প্রত্যাশা করি না এবং কোনো কৃতজ্ঞতাও চাই না (লা- নুরীদু মিনকুম জাযা-আঁও ওয়া লা- শুকূরা- - lā nurīdu minkum jazā’aw wa-lā shukūrā);",
    en: "Saying in their hearts: 'We feed you solely for the sake of Allah's pleasure (li-wajhillāh); we desire from you neither financial recompense nor formal gratitude' (lā nurīdu minkum jazā’aw wa-lā shukūrā);",
    lexicon: "لِوَجْهِ اللَّهِ: pure, unadulterated altruism devoid of transactional self-interest or social vanity.",
    core_bn: "তারা বলে, ‘আমরা কেবল আল্লাহর সন্তুষ্টির জন্য তোমাদের খাওয়াচ্ছি; আমরা কোনো প্রতিদান বা কৃতজ্ঞতা চাই না;",
    core_en: "[Saying], 'We feed you only for the countenance of Allah. We wish not from you reward or gratitude.'"
  },
  10: {
    bn: "‘নিশ্চয়ই আমরা আমাদের প্রতিপালকের পক্ষ থেকে আশঙ্কা করি এমন এক দিবসের যা হবে অত্যন্ত ভীতিপ্রদ, বিষাদময় ও সংকটপূর্ণ’ (ইন্না- নাখা-ফু মির রাব্বিনা- ইয়াওমান ‘আবূসান ক্বামত্বারীversionরা- - innā nakhāfu mir rabbinā yawman ‘abūsan qamṭarīrā)।",
    en: "'Indeed, we revere and fear from our Sustainer a Day that is austere, grim, frowning, and agonizingly distressful' (yawman ‘abūsan qamṭarīrā).",
    lexicon: "عَبُوسًا قَمْطَرِيرًا: a phase of intense contraction, stern justice, and somatic constriction.",
    core_bn: "‘আমরা আমাদের রবের পক্ষ থেকে এমন এক দিনের ভয় করি যা হবে অতি কঠোর ও ভয়ংকর।’",
    core_en: "'Indeed, We fear from our Lord a Day austere and distressful.'"
  },
  11: {
    bn: "ফলে আল্লাহ তাদেরকে রক্ষা করলেন সেই দিবসের সর্বনাশা বিপর্যয় থেকে (ফাওয়াক্বা-হুমুল্লা-হু শাররা যা-লিকাল ইয়াওমি - fa-waqāhumullāhu sharra dhālika l-yawm), এবং তাদের দান করলেন পরম প্রফুল্লতা ও আনন্দময় চিরশান্তি (ওয়া লাক্ক্বা-হুম নাদরাতাঁও ওয়া সুরূরা- - wa-laqqāhum naḍrataw wa-surūrā);",
    en: "So Allah shielded them from the catastrophic evil of that Day (fa-waqāhumullāhu sharra dhālika l-yawm), and bestowed upon them radiant splendor and blossoming joy (naḍrataw wa-surūrā);",
    lexicon: "نَضْرَةً وَسُرُورًا: the somatic glow of eternal vitality coupled with psychological tranquility.",
    core_bn: "ফলে আল্লাহ তাদের রক্ষা করলেন সেদিনের অমঙ্গল থেকে এবং তাদের দান করলেন প্রফুল্লতা ও আনন্দ;",
    core_en: "So Allah will protect them from the evil of that Day and give them radiance and happiness"
  },
  12: {
    bn: "এবং তাদের অবিচল ধৈর্যের প্রতিদান হিসেবে তাদের পুরস্কৃত করলেন চিরসবুজ জান্নাত এবং মনোহর রেশমী পোশাক দ্বারা (ওয়া জাযা-হুম বিমা- সাবারূ জান্নাতাঁও ওয়া হারীরা- - wa-jazāhum bimā ṣabarū jannataw wa-ḥarīrā)।",
    en: "And rewarded them for their patient steadfastness with gardens of paradise and garments of fine silk (jannataw wa-ḥarīrā).",
    lexicon: "بِمَا صَبَرُوا: the exact causal fruit of moral endurance and self-discipline.",
    core_bn: "এবং তাদের ধৈর্যের বিনিময়ে জান্নাত ও রেশমী পোশাক পুরস্কার দিলেন।",
    core_en: "And will reward them for what they patiently endured [with] a garden [in Paradise] and silk [garments]."
  },
  13: {
    bn: "সেখানে তারা সুসজ্জিত আসনে হেলান দিয়ে সমাসীন থাকবে (মুত্তাকি'ঈনা ফীহা- ‘অালাল আরা-য়িকি - muttaki’īna fīhā ‘ala l-arā’ik); সেখানে তারা তীব্র সূর্যের উত্তাপও দেখবে না এবং প্রচণ্ড কনকনে শীতের ঠান্ডাও অনুভব করবে না (লা- ইয়ারাওনা ফীহা- শামসাঁও ওয়া লা- যামহারীরা- - lā yarawna fīhā shamsaw wa-lā zamharīrā);",
    en: "Reclining therein upon elevated couches ( ‘ala l-arā’ik); they will experience therein neither excessive solar heat nor biting cryogenic cold (lā yarawna fīhā shamsaw wa-lā zamharīrā);",
    lexicon: "لَا يَرَوْنَ فِيهَا شَمْسًا وَلَا زَمْهَرِيرًا: thermodynamic homeostasis and perfectly regulated bioclimatic equilibrium.",
    core_bn: "সেখানে তারা আসনে হেলান দিয়ে বসবে; সেখানে অতিরিক্ত রোদ বা তীব্র শীত দেখবে না;",
    core_en: "[They will be] reclining therein on adorned couches. They will not see therein any [burning] sun or [freezing] cold."
  },
  14: {
    bn: "এবং সেখানকার বৃক্ষছায়া থাকবে তাদের ওপর অতি সন্নিকটে অবনমিত (ওয়া দা-নিয়াতান ‘আলাইহিম যিলা-লুহা- - wa-dāniyatan ‘alayhim ẓilāluhā), আর তার ফলসমূহ থাকবে হাতের নাগালে সম্পূর্ণ অনুগত (ওয়া যুল্লিversionলাত ক্বুতূফুহা- তাযলীলা- - wa-dhullilat quṭūfuhā tadhlīlā)।",
    en: "And the lush shades of the paradise trees will bend low over them, and its fruit clusters will be brought completely within effortless reach (wa-dhullilat quṭūfuhā tadhlīlā).",
    lexicon: "ذُلِّلَتْ قُطُوفُهَا: effortless physical accessibility of nutritious biological bounties.",
    core_bn: "গাছের ছায়া তাদের ওপর ঝুঁকে থাকবে এবং ফলমূল তাদের সহজ নাগালের মধ্যে থাকবে;",
    core_en: "And near above them are its shades, and its fruit to be picked will be lowered in compliance."
  },
  15: {
    bn: "এবং তাদের সামনে আবর্তন করা হবে উজ্জ্বল রূপার পাত্রসমূহ (ওয়া ইউত্বা-ফু ‘আলাইহিম বি-আ-নিয়াতিম মিন ফিদ্দাতিন - wa-yuṭāfu ‘alayhim bi-āniyatim min fiḍḍah) এবং এমন স্ফটিকস্বচ্ছ পানপাত্র যা কাঁচের মতো শুভ্র (ওয়া আকওয়া-বিন কা-নাত ক্বাওয়া-রীরা- - wa-akwābin kānat qawārīrā);",
    en: "And vessels of polished silver will be circulated among them, along with clear crystalline goblets of translucent glass (qawārīrā);",
    lexicon: "آنِيَةٍ مِّن فِضَّةٍ / قَوَارِيرَا: metallic and crystalline nanotechnology displaying aesthetic optical transparency.",
    core_bn: "এবং রূপার পাত্র ও স্ফটিকের মতো পানপাত্র তাদের সামনে আবর্তন করা হবে;",
    core_en: "And there will be circulated among them vessels of silver and cups of crystal,"
  },
  16: {
    bn: "রূপা নির্মিত কাঁচের মতো স্বচ্ছ পাত্র, যার পরিমাপ তারা নিজেরাই সুনির্দিষ্টভাবে নির্ধারণ করবে (ক্বাওয়া-রীরা মিন ফিদ্দাতিন ক্বাদ্দারূহা- তাক্বদীversionরা- - qawārīra min fiḍḍatin qaddarūhā taqdīrā)।",
    en: "Goblets made of translucent silver, precisely calibrated and measured in proportion to their desire (qaddarūhā taqdīrā).",
    lexicon: "قَدَّرُوهَا تَقْدِيرًا: customized measurement calibrated precisely to individual hydration and delight.",
    core_bn: "রূপার স্ফটিক পাত্র, যার পরিমাপ তারা সুনির্দিষ্টভাবে নির্ধারণ করবে।",
    core_en: "[Clear] glasses made from silver of which they have determined the measure."
  },
  17: {
    bn: "এবং সেখানে তাদের এমন এক পানপাত্র থেকে পান করানো হবে যার মিশ্রণ হবে সুগন্ধিময় উদ্দীপক আদা (ওয়া ইউসক্বাওনা ফীহা- কা'সান কা-না মিযা-জুহা- যানজাবীলা- - wa-yusqawna fīhā ka’san kāna mizājuhā zanjabīlā),",
    en: "And they will be given to drink therein from a cup whose refreshing mixture is ginger (zanjabīlā),",
    lexicon: "مِزَاجُهَا زَنجَبِيلًا: an invigorating biochemical infusion combining warming tonic qualities.",
    core_bn: "এবং সেখানে তাদের পান করানো হবে এমন পেয়ালা যাতে মিশ্রিত থাকবে আদা,",
    core_en: "And they will be given to drink a cup [of wine] whose mixture is of ginger"
  },
  18: {
    bn: "জান্নাতের এমন এক ঝরনাধারা যার নাম ‘সালসাবীল’ ( ‘আইনান ফীহা- তুসাম্মা- সালসাবীলা- - ‘aynan fīhā tusammā salsabīlā)।",
    en: "From a pristine celestial spring therein named Salsabil (tusammā salsabīlā).",
    lexicon: "سَلْسَبِيلًا: smoothly flowing, exquisitely palatable springwater.",
    core_bn: "জান্নাতের এক ঝরনা যার নাম সালসাবীল।",
    core_en: "[From] a spring within Paradise named Salsabeel."
  },
  19: {
    bn: "আর তাদের সেবায় চারদিকে প্রদক্ষিণ করবে চিরকিশোর সেবকমণ্ডলী (ওয়া ইয়াত্বূফু ‘আলাইহিম উইলদা-নুম মুখাল্লাদূনা - wa-yaṭūfu ‘alayhim wildānum mukhalladūn); তুমি যখন তাদের দেখবে তখন মনে করবে যেন তারা ছড়িয়ে থাকা মুক্তাদানা (ইযা- রাআইতাহুম হাসিFlowতাহুম লু'লু'আম মানছূরা- - idhā ra’aytahum ḥasibtahum lu’lu’am manthūrā)।",
    en: "And there will circulate around them youth of eternal youthfulness and radiant grace (wildānum mukhalladūn); when you behold them, you would reckon them to be scattered, luminous pearls (lu’lu’am manthūrā).",
    lexicon: "وِلْدَانٌ مُّخَلَّدُونَ: entities preserved in youthful biological perfection; لُؤْلُؤًا مَّنثُورًا: sparkling elegance and dynamic activity.",
    core_bn: "আর তাদের সেবায় ঘুরবে চিরকিশোরেরা; দেখলে মনে হবে যেন ছড়িয়ে থাকা মুক্তাদানা।",
    core_en: "There will circulate among them young boys made eternal. When you see them, you would think them [as beautiful as] scattered pearls."
  },
  20: {
    bn: "আর তুমি যখন সেখানে তাকাবে তখন কেবল অফুরন্ত নিয়ামত ও ঐশ্বর্য এবং এক সুমহান সাম্রাজ্যই দেখতে পাবে (ওয়া ইযা- রাআইতা ছাম্মা রাআইতা না‘ঈমাঁও ওয়া মুলকান কাবীরা- - wa-idhā ra’ayta thamma ra’ayta na‘īmaw wa-mulkan kabīrā)।",
    en: "And wherever you gaze therein, you will behold boundless bliss and a magnificent, transcendent realm (mulkan kabīrā).",
    lexicon: "مُلْكًا كَبِيرًا: vast cosmic estates possessing boundless sovereign beauty.",
    core_bn: "আর যখন আপনি তাকাবেন তখন দেখতে পাবেন অফুরন্ত নেয়ামত ও বিশাল সাম্রাজ্য।",
    core_en: "And when you look there [in Paradise], you will see pleasure and great dominion."
  },
  21: {
    bn: "তাদের পরিধানে থাকবে সূক্ষ্ম সবুজ রেশম ও ভারী ব্রোকেডের বস্ত্র ( ‘অা-লিয়াহুম ছিয়া-বু সুন্দুসিন খুদরুঁও ওয়া ইসতাবারাক্ব - ‘āliyahum thiyābu sundusin khuḍruw wa-istabraq); এবং তাদেরকে পরানো হবে রূপার সুদৃশ্য কঙ্কণ (ওয়া হুল্লূ- আসা-বিরা মিন ফিদ্দাহ - wa-ḥullū asāwira min fiḍḍah); আর তাদের প্রতিপালক তাদের পান করাবেন এক পরম পবিত্র, নিষ্কলুষ ও পরিচ্ছন্ন পানীয় (ওয়া সাক্বা-হুম রাব্বুহুম শারা-বান ত্বাহূরা- - wa-saqāhum rabbuhum sharāban ṭahūrā)।",
    en: "Upon them will be garments of fine green silk and rich brocade (sundusin khuḍruw wa-istabraq); and they will be adorned with bracelets of silver, and their Sustainer will grant them to drink a purifying, clarifying beverage (sharāban ṭahūrā).",
    lexicon: "شَرَابًا طَهُورًا: pristine celestial drink cleansing the mind and soul of all lingering entropy or sadness.",
    core_bn: "তাদের পরনে থাকবে সূক্ষ্ম সবুজ রেশম ও মোটা রেশমের পোশাক, এবং রূপার চুড়ি পরানো হবে; আর তাদের রব তাদের পান করাবেন পরম পবিত্র পানীয়।",
    core_en: "Upon the inhabitants will be green garments of fine silk and brocade. And they will be adorned with bracelets of silver, and their Lord will give them a purifying drink."
  },
  22: {
    bn: "তাদের বলা হবে: ‘নিশ্চয়ই এটি তোমাদের কর্মের পরম প্রতিদান (ইন্না হা-যা- কা-না লাকুম জাযা-আঁও - inna hādhā kāna lakum jazā’ā), এবং তোমাদের যাবতীয় প্রচেষ্টা ও সাধনা ছিল প্রশংসিত ও গৃহীত’ (ওয়া কা-না সা‘ইউকুম মাশকূরা- - wa-kāna sa‘yukum mashkūrā)।",
    en: "It will be said: 'Indeed, this is an immense recompense for your deeds, and your purposeful striving has been acknowledged and rewarded with appreciation' (sa‘yukum mashkūrā).",
    lexicon: "سَعْيُكُم مَّشْكُورًا: divine systemic appreciation for sincere human striving and ethical contribution.",
    core_bn: "‘এটিই তোমাদের পুরস্কার এবং তোমাদের চেষ্টা ছিল গৃহীত ও প্রশংসিত।’",
    core_en: "[And it will be said], 'Indeed, this is for you a reward, and your effort has been appreciated.'"
  },
  23: {
    bn: "নিশ্চয়ই আমরা স্বয়ং তোমার প্রতি পর্যায়ক্রমে এই কুরআন অবতীর্ণ করেছি (ইন্না- নাহনু নায্যালনা- ‘আলাইকাল ক্বুরআ-না তানযীলা- - innā naḥnu nazzalnā ‘alayka l-qur’āna tanzīlā)।",
    en: "Indeed, it is We Who have sent down unto you the recitative Quran in gradual, purposeful revelation (nazzalnā ‘alayka l-qur’āna tanzīlā).",
    lexicon: "تَنزِيلًا: systematic, staged pedagogical descent attuned to historical events.",
    core_bn: "নিশ্চয়ই আমি আপনার প্রতি কুরআন অবতীর্ণ করেছি পর্যায়ক্রমে।",
    core_en: "Indeed, it is We who have sent down to you, [O Muhammad], the Qur'an progressively."
  },
  24: {
    bn: "অতএব তুমি তোমার প্রতিপালকের ফয়সালার জন্য দৃঢ়তার সাথে ধৈর্য ধারণ করো (ফাসবির লিহুকমি রাব্বিকা - fa-ṣbir li-ḥukmi rabbik), আর তাদের মধ্য থেকে কোনো পাপাচারী কিংবা চরম অকৃতজ্ঞ কাফিরের আনুগত্য কোরো না (ওয়া লা- তুত্বি‘ মিনহুম আ-ছিমান আও কাফূরা- - wa-lā tuṭi‘ minhum āthiman aw kafūrā)।",
    en: "So endure with patience for the decree of your Sustainer, and obey not from among them any habitual sinner or persistent truth-denier (āthiman aw kafūrā).",
    lexicon: "آثِمًا أَوْ كَفُورًا: resisting corrupt political authorities and nihilistic moral deniers.",
    core_bn: "অতএব আপনার রবের ফয়সালায় ধৈর্য ধরুন এবং তাদের মধ্য থেকে কোনো পাপাচারী বা কাফিরের আনুগত্য করবেন না।",
    core_en: "So be patient for the decision of your Lord and do not obey from among them a sinner or an ungrateful [disbeliever]."
  },
  25: {
    bn: "এবং সকাল-সন্ধ্যায় তোমার প্রতিপালকের পবিত্র নাম স্মরণ করো (ওয়াযকুরিসমা রাব্বিকা বুকরাতাঁও ওয়া আসীলা- - wadhkuri sma rabbika bukrataw wa-aṣīlā),",
    en: "And remember the Name of your Sustainer at daybreak and at sunset (bukrataw wa-aṣīlā),",
    lexicon: "بُكْرَةً وَأَصِيلًا: calibrating daily consciousness at circadian boundaries.",
    core_bn: "এবং সকাল-সন্ধ্যায় আপনার রবের নাম স্মরণ করুন,",
    core_en: "And mention the name of your Lord [in prayer] morning and evening"
  },
  26: {
    bn: "এবং রাতের কিছু অংশে তাঁর সমীপে সেজদায় অবনত হও (ওয়া মিনাল লাইলি ফাসজুদ লাহূ - wa-mina l-layli fa-sjud lah) এবং রাতের দীর্ঘ সময়ব্যাপী তাঁর পবিত্রতা ও মহিমা ঘোষণা করো (ওয়া সাব্বিহহু লাইলান ত্বাবীলা- - wa-sabbiḥ’hu laylan ṭawīlā)।",
    en: "And during the night prostrate unto Him, and glorify Him through long stretches of the night (wa-sabbiḥ’hu laylan ṭawīlā).",
    lexicon: "سَبِّحْهُ لَيْلًا طَوِيلًا: extensive nocturnal meditation reinforcing spiritual resilience.",
    core_bn: "এবং রাতের কিছু অংশে তাঁর জন্য সিজদা করুন এবং রাতের দীর্ঘ প্রহরে তাঁর মহিমা ঘোষণা করুন।",
    core_en: "And during the night prostrate to Him and exalt Him a long [part of the] night."
  },
  27: {
    bn: "নিশ্চয়ই এই লোকেরা ক্ষণস্থায়ী পার্থিব জীবনকেই ভালোবাসে (ইন্না হা-উলা-য়ি ইউহিব্বূনাল ‘অা-জিলাতা - inna hā’ulā’i yuḥibbūna l-‘ājilah), আর তারা নিজেদের সামনে রেখে আসা এক মহাসংকটময় ও কঠিন দিবসকে সম্পূর্ণ অবহেলা ও উপেক্ষা করে (ওয়া ইয়াযারূনা ওয়ারা-আহুম ইয়াওমান ছাক্বীলা- - wa-yadharūna warā’ahum yawman thaqīlā)।",
    en: "Indeed, these people passionately love the fleeting, immediate worldly life (al-‘ājilah), and leave behind them in total neglect a gravely weighty and strenuous Day (yawman thaqīlā).",
    lexicon: "يَوْمًا ثَقِيلًا: a Day of immense ontological weight and inescapable cosmic accountability.",
    core_bn: "এ লোকেরা পার্থিব জীবন ভালোবাসে এবং নিজেদের সামনে এক অতি কঠিন দিনকে উপেক্ষা করে।",
    core_en: "Indeed, these [disbelievers] love the fleeting life and leave behind them a grave Day."
  },
  28: {
    bn: "আমরাই তাদেরকে সৃষ্টি করেছি এবং তাদের অঙ্গ-প্রত্যঙ্গ ও গঠনকে সুদৃঢ় করেছি (নাহনু খালাক্বনা-হুম ওয়া শাদাদনা- আসরাহুম - naḥnu khalaqnāhum wa-shadadnā asrahum); আর যখন আমরা ইচ্ছা করব, তখন তাদের পরিবর্তে তাদের সদৃশ এক নতুন জাতিকে সম্পূর্ণরূপে প্রতিস্থাপন করব (ওয়া ইযা- শি'না- বাদ্দালনা- আমছা-লাহুম তাবদীversionলা- - wa-idhā shi’nā baddalnā amthālahum tabdīlā)।",
    en: "It is We Who created them and firmly reinforced their joints, anatomy, and physical framework (shadadnā asrahum); and whenever We will, We can replace them with their like in complete civilizational transformation (baddalnā amthālahum tabdīlā).",
    lexicon: "شَدَدْنَا أَسْرَهُمْ: anatomical skeletal and muscular cohesion; بَدَّلْنَا أَمْثَالَهُمْ: evolutionary and civilizational replacement of defunct societies.",
    core_bn: "আমিই তাদের সৃষ্টি করেছি এবং তাদের গঠনকে মজবুত করেছি; আর যখন ইচ্ছা করব তাদের মতো জাতিকে পরিবর্তন করে আনব।",
    core_en: "We have created them and strengthened their forms, and when We will, We can change their likenesses with [complete] alteration."
  },
  29: {
    bn: "নিশ্চয়ই এটি এক চিরন্তন স্মারক ও উপদেশ (ইন্না হা-যিহী তাযকিরাহ - inna hādhihī tadhkirah); অতএব যার ইচ্ছা সে তার প্রতিপালকের দিকে প্রত্যাবর্তনের পথ বেছে নিক (ফামান শা-আত্তাকাযা ইলা- রাব্বিহী সাবীলা- - faman shā’a ttakhadha ilā rabbihī sabīlā)।",
    en: "Indeed, this is an illuminating reminder and message (tadhkirah); so whoever wills, let him adopt a path leading unto his Sustainer (faman shā’a ttakhadha ilā rabbihī sabīlā).",
    lexicon: "تَذْكِرَةٌ: awakening moral consciousness without compulsion.",
    core_bn: "নিশ্চয়ই এটি এক উপদেশ; অতএব যার ইচ্ছা সে রবের পথ অবলম্বন করুক।",
    core_en: "Indeed, this is a reminder, so he who wills may take to his Lord a way."
  },
  30: {
    bn: "আর তোমরা কোনো ইচ্ছাই করতে পারো না যদি না আল্লাহ ইচ্ছা করেন (ওয়া মা- তাশা-ঊনা ইল্লা- আইঁ ইয়াশা-আল্লা-হ - wa-mā tashā’ūna illā ay yashā’allāh); নিশ্চয়ই আল্লাহ সর্বজ্ঞ ও পরম প্রজ্ঞাময় (ইন্নাল্লা-হা কা-না ‘অালীমান হাকীমা- - innallāha kāna ‘alīman ḥakīmā)।",
    en: "And you cannot will except that Allah wills through His universal governing laws; indeed, Allah is All-Knowing, the All-Wise (innallāha kāna ‘alīman ḥakīmā).",
    lexicon: "إِلَّا أَن يَشَاءَ اللَّهُ: human will operates bounded inside the overarching deterministic matrix of divine cosmic wisdom.",
    core_bn: "আর তোমরা ইচ্ছা করতে পারো না আল্লাহর ইচ্ছা ছাড়া; নিশ্চয়ই আল্লাহ সর্বজ্ঞ ও প্রজ্ঞাময়।",
    core_en: "And you do not will except that Allah wills. Indeed, Allah is ever Knowing and Wise."
  },
  31: {
    bn: "তিনি যাকে ইচ্ছা তাঁর রহমত ও অনুগ্রহের চাদরে অন্তর্ভুক্ত করেন (ইউদখিলু মাইঁ ইয়াশা-উ ফী রাহমাতিহী - yudkhilu may yashā’u fī raḥmatih); আর অত্যাচারী পাপাচারীদের জন্য তিনি প্রস্তুত করে রেখেছেন এক যন্ত্রণাদায়ক মর্মন্তুদ শাস্তি (ওয়ায-যা-লিমীনা আ‘আদ্দা লাহুম ‘আযা-বান আলীমা- - waẓ-ẓālimīna a‘adda lahum ‘adhāban alīmā)।",
    en: "He admits whom He wills into His mercy through their righteous alignment; and for the unjust oppressors He has prepared an agonizing retribution (a‘adda lahum ‘adhāban alīmā).",
    lexicon: "فِي رَحْمَتِهِ: divine sanctuary and ontological elevation; عَذَابًا أَلِيمًا: painful systemic reaction for unrepentant oppression.",
    core_bn: "তিনি যাকে ইচ্ছা তাঁর রহমতে প্রবেশ করান; আর যালেমদের জন্য তিনি প্রস্তুত রেখেছেন যন্ত্রণাদায়ক শাস্তি।",
    core_en: "He admits whom He wills into His mercy; but the wrongdoers - He has prepared for them a painful punishment."
  }
};

// ==========================================
// Surah 77: Al-Mursalat (50 ayahs)
// ==========================================
const s77 = {
  1: {
    bn: "শপথ পরপর প্রেরণকৃত মহাজাগতিক ও বায়বীয় শক্তির, যা পর্যায়ক্রমে কল্যাণ ছড়িয়ে দেয় (ওয়াল মুরসালা-তি ‘উরফা- - wal-mursalāti ‘urfā),",
    en: "By the emissary atmospheric winds and cosmic forces sent forth in successive waves of beneficial purpose (wal-mursalāti ‘urfā),",
    lexicon: "الْمُرْسَلَاتِ عُرْفًا: atmospheric winds and celestial forces dispatched in continuous order for ecological equilibrium.",
    core_bn: "শপথ পরপর পাঠানো বাতাসের যা কল্যাণ বয়ে আনে,",
    core_en: "By those [winds] sent forth in gusts"
  },
  2: {
    bn: "অতঃপর যা প্রচণ্ড ঘূর্ণিবায়ুর বেগে ঝড়ো গতিতে প্রবাহিত হয় (ফাল‘অা-সিফা-তি ‘আসফা- - fal-‘āṣifāti ‘aṣfā),",
    en: "And then raging violently as devastating tempestuous gales (fal-‘āṣifāti ‘aṣfā),",
    lexicon: "الْعَاصِفَاتِ عَصْفًا: high-velocity cyclonic storms and kinetic atmospheric turbulence.",
    core_bn: "অতঃপর যা তীব্র ঝড়ের বেগে বইতে থাকে,",
    core_en: "And the winds that blow violently"
  },
  3: {
    bn: "শপথ সেই মেঘমালা ও বৃষ্টিবাহী শক্তির, যা জলীয়কণাকে দিগ্বিদিকে ব্যাপকভাবে ছড়িয়ে দেয় (ওয়ান-না-শিরা-তি নাশরা- - wan-nāshirāti nashrā),",
    en: "And by the dispersing forces that scatter rainclouds and biological seeds far and wide (wan-nāshirāti nashrā),",
    lexicon: "النَّاشِرَاتِ نَشْرًا: wide atmospheric distribution of moisture and biological gametes.",
    core_bn: "শপথ যা মেঘমালাকে ব্যাপকভাবে ছড়িয়ে দেয়,",
    core_en: "And [by] the winds that scatter [clouds] widely"
  },
  4: {
    bn: "অতঃপর সত্য ও মিথ্যার মাঝে সুস্পষ্ট পার্থক্যরেখা টেনে দেয় (ফালফা-রিক্বা-তি ফারক্বা- - fal-fāriqāti farqā),",
    en: "And by the decisive forces that distinguish clearly between truth and falsehood (fal-fāriqāti farqā),",
    lexicon: "الْفَارِقَاتِ فَرْقًا: discerning principles separating cosmic order from chaos, and justice from tyranny.",
    core_bn: "অতঃপর যা সুস্পষ্ট পার্থক্য তৈরি করে দেয়,",
    core_en: "And those that bring criterion"
  },
  5: {
    bn: "অতঃপর মানুষের অন্তরে উপদেশ ও ঐশী স্মরণ পৌঁছে দেয় (ফালমুলক্বিয়া-তি যিকরা- - fal-mulqiyāti dhikrā),",
    en: "And by the angelic emissaries who deliver reminders of divine wisdom unto human consciousness (fal-mulqiyāti dhikrā),",
    lexicon: "الْمُلْقِيَاتِ ذِكْرًا: revelation transmitted into the human mind awakening moral alertness.",
    core_bn: "অতঃপর যা অন্তরে উপদেশ পৌঁছে দেয়,",
    core_en: "And those that deliver a message [of warning]"
  },
  6: {
    bn: "ওজর-আপত্তি খণ্ডন করার উদ্দেশ্যে কিংবা চূড়ান্ত সতর্কবাণী প্রদানের জন্য ( ‘উযরান আও নুযরা- - ‘udhran aw nudhrā);",
    en: "To leave no excuse for negligence, or to serve as an unequivocal warning ( ‘udhran aw nudhrā);",
    lexicon: "عُذْرًا أَوْ نُذْرًا: forensic justification: establishing proof so none can claim ignorance.",
    core_bn: "ওজর খণ্ডন করতে কিংবা সতর্ক করতে;",
    core_en: "As justification or warning,"
  },
  7: {
    bn: "নিশ্চয়ই তোমাদেরকে যার প্রতিশ্রুতি দেওয়া হচ্ছে তা অবশ্যই বাস্তবায়িত হবে (ইন্নামা- তূ‘অাদূনা লাওয়া-ক্বি‘ - innamā tū‘adūna la-wāqi‘)।",
    en: "Indeed, that which you are promised is bound to occur as an absolute cosmic certainty (la-wāqi‘).",
    lexicon: "لَوَاقِعٌ: deterministic certainty of the promised cosmic transformation.",
    core_bn: "তোমাদেরকে যার প্রতিশ্রুতি দেওয়া হচ্ছে তা অবশ্যই ঘটবে।",
    core_en: "Indeed, what you are promised is bound to occur."
  },
  8: {
    bn: "অতঃপর যখন নক্ষত্রমণ্ডল তাদের আলো হারিয়ে নিভে যাবে ও বিলুপ্ত হবে (ফা-ইযান-নুজূমু ত্বুমিসাত - fa-idhan-nujūmu ṭumisat),",
    en: "So when the stars are extinguished and their radiant light is blotted out (ṭumisat),",
    lexicon: "طُمِسَتْ: stellar exhaustion, black dwarf cooling, and photonic cessation.",
    core_bn: "যখন নক্ষত্ররাজির আলো বিলুপ্ত হবে,",
    core_en: "So when the stars are obliterated"
  },
  9: {
    bn: "এবং যখন মহাজাগতিক আকাশ বিদীর্ণ ও ফেটে উন্মুক্ত হবে (ওয়া ইযাস-সামা-উ ফুরিযাত - wa-idhas-samā’u furijat),",
    en: "And when the celestial canopy is rent asunder and opened wide (furijat),",
    lexicon: "فُرِجَتْ: systemic rifts and tearing across the space-time continuum.",
    core_bn: "এবং যখন আকাশ বিদীর্ণ হবে,",
    core_en: "And when the heaven is opened"
  },
  10: {
    bn: "এবং যখন পর্বতমালাকে সমূলে উৎপাটিত করে ধূলিসাৎ ও চূর্ণ করা হবে (ওয়া ইযাল জিবা-লু নুসিফাত - wa-idhal-jibālu nusifat),",
    en: "And when the massive tectonic mountains are pulverized and blown away as scattered dust (nusifat),",
    lexicon: "نُسِفَتْ: explosive geological pulverization into weightless particulate matter.",
    core_bn: "এবং যখন পর্বতমালা চূর্ণ-বিচূর্ণ হবে,",
    core_en: "And when the mountains are blown away"
  },
  11: {
    bn: "এবং যখন রাসূলগণকে তাদের নির্ধারিত সাক্ষ্যের সময়ে সমবেত করা হবে (ওয়া ইযার-রুসুলু উক্ক্বিতাত - wa-idhar-rusulu uqqitat),",
    en: "And when the messengers are assembled at their appointed time of universal testimony (uqqitat),",
    lexicon: "أُقِّتَتْ: synchronizing all historical prophetic testimonies at the ultimate judicial trial.",
    core_bn: "এবং যখন রাসূলগণকে নির্ধারিত সময়ে একত্র করা হবে,",
    core_en: "And when the messengers are gathered to their time appointed -"
  },
  12: {
    bn: "এসব বিষয় কোন দিবসের জন্য স্থগিত ও নির্ধারিত রাখা হয়েছিল (লি-আইয়ি ইয়াওমিন উজ্বজিলাত - li-ayyi yawmin ujjilat)?",
    en: "For what monumental Day has this judicial reckoning been deferred (li-ayyi yawmin ujjilat)?",
    lexicon: "أُجِّلَتْ: deliberate cosmic postponement allowing humanity time to act.",
    core_bn: "কোন দিনের জন্য এ সব স্থগিত রাখা হয়েছিল?",
    core_en: "For what Day was it postponed?"
  },
  13: {
    bn: "চূড়ান্ত বিচার ও ফয়সালার সেই মহাদিবসের জন্য (লিয়াওমিল ফাসল - li-yawmi l-faṣl)।",
    en: "For the Day of Decisive Sorting and Final Separation of truth from falsehood (li-yawmi l-faṣl).",
    lexicon: "يَوْمِ الْفَصْلِ: the universal sorting day segregating righteous order from rebellious entropy.",
    core_bn: "চূড়ান্ত ফয়সালার দিনের জন্য।",
    core_en: "For the Day of Judgement."
  },
  14: {
    bn: "আর কিসে তোমাকে উপলব্ধি করাবে যে সেই চূড়ান্ত ফয়সালার দিনটি কী (ওয়া মা- আদরা-কা মা- ইয়াওমুল ফাসল - wa-mā adrāka mā yawmu l-faṣl)?",
    en: "And what will impart unto you the profound reality of what the Day of Decisive Sorting is (wa-mā adrāka mā yawmu l-faṣl)?",
    lexicon: "وَمَا أَدْرَاكَ: transcendent emphasis on the awe-inspiring magnitude of final judgment.",
    core_bn: "আর কিসে আপনাকে জানাবে চূড়ান্ত ফয়সালার দিন কী?",
    core_en: "And what can make you know what is the Day of Judgement?"
  },
  15: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: absolute systemic ruin and ontological devastation for unrepentant deniers.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  16: {
    bn: "আমরা কি পূর্ববর্তী অবাধ্য জাতিসমূহকে তাদের পাপাচারের কারণে ধ্বংস করে দেইনি (আলাম নুহলিকিল আওয়ালীন - alam nuhliki l-awwalīn)?",
    en: "Did We not annihilate the ancient corrupt civilizations who preceded them (alam nuhliki l-awwalīn)?",
    lexicon: "نُهْلِكِ الْأَوَّلِينَ: historical extinction of civilizations violating foundational moral laws.",
    core_bn: "আমি কি পূর্ববর্তীদের ধ্বংস করিনি?",
    core_en: "Did We not destroy the former peoples?"
  },
  17: {
    bn: "অতঃপর আমরা পরবর্তী সীমালঙ্ঘনকারীদেরও তাদের অনুগামী করেছিলাম (ছুম্মা নুতবি‘উহুমুল আ-খিরীন - thumma nutbi‘uhumu l-ākhirīn)।",
    en: "Then We caused the later transgressors to follow them into ruin (nutbi‘uhumu l-ākhirīn).",
    lexicon: "نُتْبِعُهُمُ: universal historical continuity: the same physical and moral laws apply to subsequent eras.",
    core_bn: "তারপর পরবর্তীদেরও তাদের অনুগামী করেছি।",
    core_en: "Then We will follow them up with the later ones."
  },
  18: {
    bn: "অপরাধীদের ক্ষেত্রে আমরা এভাবেই নীতি কার্যকর করে থাকি (কাযা-লিকা নাফ‘আলু বিলমুজরিমীন - kadhālika naf‘alu bil-mujrimīn)।",
    en: "Thus do We deal with the chronic criminals and transgressors (kadhālika naf‘alu bil-mujrimīn).",
    lexicon: "بِالْمُجْرِمِينَ: the deterministic consequence awaiting all entities who persist in crime.",
    core_bn: "অপরাধীদের সাথে আমি এমনই আচরণ করি।",
    core_en: "Thus do We deal with the criminals."
  },
  19: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: reiterative cadence reinforcing inescapable accountability.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  20: {
    bn: "আমরা কি তোমাদেরকে সৃষ্টি করিনি এক নগণ্য ও তুচ্ছ তরল শুক্রবিন্দু থেকে (আলাম নাখলুক্বকুম মিম মা-য়িম মাহীন - alam nakhluqkkum mim mā’im mahīn),",
    en: "Did We not create you from a humble, insignificant seminal fluid (mim mā’im mahīn),",
    lexicon: "مَّاءٍ مَّهِينٍ: microscopic seminal fluid originating organic human life.",
    core_bn: "আমি কি তোমাদের তুচ্ছ পানি থেকে সৃষ্টি করিনি,",
    core_en: "Did We not create you from a liquid disdained?"
  },
  21: {
    bn: "অতঃপর আমরা তা স্থাপন করেছি এক সুসংরক্ষিত ও নিরাপদ মাতৃগর্ভে (ফাজা‘আলনা-হু ফী ক্বারা-রিম মাকীন - fa-ja‘alnāhu fī qarārim makīn),",
    en: "Whereupon We deposited it into a secure, protected biological repository—the maternal womb (fī qarārim makīn),",
    lexicon: "قَرَارٍ مَّكِينٍ: the biomechanically cushioned, thermally regulated uterine environment.",
    core_bn: "তারপর তা রেখেছি এক নিরাপদ আশ্রয়ে,",
    core_en: "And We placed it in a firm lodging"
  },
  22: {
    bn: "এক সুনির্দিষ্ট ও পরিমাপকৃত সময়কাল পর্যন্ত (ইলা- ক্বাদারিম মা‘লূম - ilā qadarim ma‘lūm)?",
    en: "For a known, precisely calibrated gestational duration (ilā qadarim ma‘lūm)?",
    lexicon: "قَدَرٍ مَّعْلُومٍ: the precise nine-month biological timetable of human gestation.",
    core_bn: "এক নির্ধারিত সময় পর্যন্ত?",
    core_en: "For a known extent?"
  },
  23: {
    bn: "অতঃপর আমরা এর অঙ্গসংস্থান সুষম ও পরিমাপ করেছি; আর আমরা কতই না উৎকৃষ্ট পরিমাপকারী (ফাক্বাদারনা- ফানি‘মাল ক্বা-দিরূন - fa-qadarnā fa-ni‘ma l-qādirūn)।",
    en: "Thus We calibrated and proportioned your form; and how excellent are We at biological programming and calibration (fa-ni‘ma l-qādirūn)!",
    lexicon: "فَقَدَرْنَا فَنِعْمَ الْقَادِرُونَ: divine precision in cellular differentiation and genetic architecture.",
    core_bn: "অতঃপর আমি পরিমাপ করেছি; আর আমি কতই না শ্রেষ্ঠ পরিমাপকারী।",
    core_en: "And We determined [it], and excellent are We to determine."
  },
  24: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: solemn verdict on arrogant skepticism toward biological miracles.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  25: {
    bn: "আমরা কি পৃথিবীকে বানাইনি এক বিশাল আঁধার ও আধার যা সবাইকে ধারণ করে (আলাম নাজ‘অালিল আরদ্বা কিফা-তা- - alam naj‘ali l-arḍa kifātā),",
    en: "Have We not made the earth an immense receptacle and reservoir that gathers and encloses all (kifātā),",
    lexicon: "كِفَاتًا: gravitational receptacle drawing, holding, and gathering matter to its surface.",
    core_bn: "আমি কি পৃথিবীকে সবার ধারক বানাইনি,",
    core_en: "Have We not made the earth a container"
  },
  26: {
    bn: "জীবিত ও মৃত উভয়কেই (আহয়া-আঁও ওয়া আমওয়া-তা- - aḥyā’aw wa-amwātā)?",
    en: "Both the living upon its surface and the dead within its soil (aḥyā’aw wa-amwātā)?",
    lexicon: "أَحْيَاءً وَأَمْوَاتًا: ecological cycling sustaining biological organisms and interring decayed remains.",
    core_bn: "জীবিত ও মৃত উভয়কেই?",
    core_en: "Of the living and the dead?"
  },
  27: {
    bn: "এবং আমরা তাতে স্থাপন করেছি সুউচ্চ সুদৃঢ় পর্বতমালা (ওয়া জা‘আলনা- ফীহা- রাওয়া-সিয়া শা-মিখা-ত - wa-ja‘alnā fīhā rawāsiya shāmikhāt), এবং তোমাদের পান করিয়েছি মিষ্টি ও সুপেয় সুস্বাদু পানি (ওয়া আসক্বাইনা-কুম মা-আন ফুরা-তা- - wa-asqaynākum mā’an furātā)।",
    en: "And We placed therein towering, firmly anchored mountains (rawāsiya shāmikhāt), and gave you to drink fresh, sweet, palatable water (mā’an furātā).",
    lexicon: "رَوَاسِيَ شَامِخَاتٍ: deep-rooted orogenic mountain roots stabilizing continental crust; مَاءً فُرَاتًا: desalted, pure hydrological precipitation.",
    core_bn: "এবং তাতে স্থাপন করেছি সুউচ্চ পর্বত এবং তোমাদের পান করিয়েছি সুমিষ্ট পানি।",
    core_en: "And We placed therein lofty, firmly set mountains and have given you to drink sweet water."
  },
  28: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: condemnation of ungrateful denial of geological and hydrological bounties.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  29: {
    bn: "তাদের বলা হবে: ‘চলো সেই শাস্তির দিকে যা তোমরা পৃথিবীতে অস্বীকার ও মিথ্যা মনে করতে (ইনত্বালিক্বূ- ইলা- মা- কুনতুম বিহী তুকাযযিবূন - inṭaliqū ilā mā kuntum bihī tukadhdhibūn);",
    en: "It will be said: 'Depart unto that which you persistently used to deny and falsify!' (inṭaliqū ilā mā kuntum bihī tukadhdhibūn);",
    lexicon: "انطَلِقُوا: forced onward march into retributive reality.",
    core_bn: "বলা হবে, ‘চলো তারই দিকে যা তোমরা অস্বীকার করতে;",
    core_en: "[They will be told], 'Proceed to that which you used to deny.'"
  },
  30: {
    bn: "‘চলো এমন এক ধোঁয়াশার ছায়ার দিকে যা তিন শাখাবিশিষ্ট প্লাজমাস্তম্ভে বিভক্ত (ইনত্বালিক্বূ- ইলা- যিল্লিন যী ছালা-ছি শু‘আব - inṭaliqū ilā ẓillin dhī thalāthi shu‘ab),",
    en: "'Depart unto the suffocating shadow of smoke ascending in three towering columns' (dhī thalāthi shu‘ab),",
    lexicon: "ظِلٍّ ذِي ثَلَاثِ شُعَبٍ: massive turbulent volcanic/thermal smoke columns branching tri-directionally.",
    core_bn: "‘চলো তিন শাখাবিশিষ্ট ধোঁয়ার ছায়ার দিকে,",
    core_en: "'Proceed to a shadow [of smoke] having three columns'"
  },
  31: {
    bn: "‘যা না কোনো শীতল ছায়া দেয়, আর না প্রজ্বলিত অগ্নিশিখার উত্তাপ থেকে রক্ষা করে’ (লা- যালীলিঁও ওয়া লা- ইয়ুগনী মিনাল লাহাব - lā ẓalīliw wa-lā yughnī mina l-lahab)।",
    en: "'Neither giving cooling shade nor protecting against the intense, leaping blaze' (lā ẓalīliw wa-lā yughnī mina l-lahab).",
    lexicon: "لَا يُغْنِي مِنَ اللَّهَبِ: pseudo-shadow offering zero thermal shielding against radiation.",
    core_bn: "‘যা ছায়াদানকারী নয় এবং যা আগুনের শিখা থেকেও বাঁচায় না।’",
    core_en: "[No shade] cool or availing against the flame."
  },
  32: {
    bn: "নিশ্চয়ই সেই জাহান্নাম এমন সব বিশালাকার অগ্নিস্ফুলিঙ্গ নিক্ষেপ করে যা সুবিশাল অট্টালিকার মতো বৃহদাকার (ইন্নাহা- তারমী বিশারারিন কালক্বাসর - innahā tarmī bi-shararin kal-qaṣr),",
    en: "Indeed, it hurls forth monumental sparks of fire as gigantic as massive towers and castles (bi-shararin kal-qaṣr),",
    lexicon: "بِشَرَرٍ كَالْقَصْرِ: massive kinetic plasma bursts erupting from core combustion.",
    core_bn: "নিশ্চয়ই তা অট্টালিকার মতো বড় বড় স্ফুলিঙ্গ নিক্ষেপ করে,",
    core_en: "Indeed, it throws sparks [as huge] as a fortress,"
  },
  33: {
    bn: "যেন সেগুলো তীব্র গতির পিতলবর্ণ হলুদ উষ্ট্রীর মতো আলোড়িত (কা-আন্নাহূ জিমা-লাতুন সুফর - ka-annahū jimālatun ṣufr)।",
    en: "As though they were swift, luminous, copper-hued camels charging across space (jimālatun ṣufr).",
    lexicon: "جِمَالَتٌ صُفْرٌ: visual trajectory of undulating fiery projectiles.",
    core_bn: "যেন তা হলুদ উটের দল।",
    core_en: "As if they were yellowish [black] camels."
  },
  34: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: catastrophic loss awaiting the mockers of final reality.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  35: {
    bn: "এটি এমন এক দিবস যেদিন তারা কোনো ওজর বা কথা বলতে পারবে না (হা-যা- ইয়াওমু লা- ইয়ানত্বিক্বূন - hādhā yawmu lā yanṭiqūn),",
    en: "This is a Day wherein they will not be able to utter speech or argument (lā yanṭiqūn),",
    lexicon: "لَا يَنطِقُونَ: forensic silencing when guilt is absolute and empirical.",
    core_bn: "এটি এমন এক দিন যেদিন তারা কথা বলতে পারবে না,",
    core_en: "This is a Day they will not speak,"
  },
  36: {
    bn: "এবং তাদেরকে অনুমতিও দেওয়া হবে না যাতে তারা কোনো অজুহাত পেশ করতে পারে (ওয়া লা- ইউ'যানু লাহুম ফাইয়া‘তাযিরূন - wa-lā yu’dhanu lahum fa-ya‘tadhirūn)।",
    en: "Nor will permission be granted unto them so that they might put forward excuses (fa-ya‘tadhirūn).",
    lexicon: "فَيَعْتَذِرُونَ: termination of the phase of rationalization.",
    core_bn: "এবং তাদের ওজর পেশ করার অনুমতিও দেওয়া হবে না।",
    core_en: "Nor will it be permitted for them to make an excuse."
  },
  37: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: eternal regret when defenses evaporate.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  38: {
    bn: "এটি হলো সেই চূড়ান্ত বিচার ও ফয়সালার দিন (হা-যা- ইয়াওমুল ফাসলি - hādhā yawmu l-faṣl); আমরা তোমাদেরকে এবং তোমাদের পূর্ববর্তী সমস্ত মানবজাতিকে একত্রিত করেছি (জামা‘না-কুম ওয়াল আওয়ালীন - jama‘nākum wal-awwalīn);",
    en: "This is the Day of Decisive Sorting (hādhā yawmu l-faṣl); We have assembled you alongside all the ancient generations who preceded you (jama‘nākum wal-awwalīn);",
    lexicon: "جَمَعْنَاكُمْ وَالْأَوَّلِينَ: cosmic simultaneous assembly across all historical spacetime.",
    core_bn: "এটি ফয়সালার দিন; আমি তোমাদের এবং পূর্ববর্তীদের একত্র করেছি;",
    core_en: "This is the Day of Judgement; We have gathered you and the earlier peoples."
  },
  39: {
    bn: "অতএব তোমাদের যদি ফাঁকি দেওয়ার কোনো চাতুরী বা কৌশল থাকে, তবে আমার বিপরীতে তা প্রয়োগ করে দেখো (ফা-ইন কা-না লাকুম কাইদুন ফাকীদূন - fa-in kāna lakum kaydun fakīdūn)!",
    en: "So if you possess any plot, scheme, or escape mechanism, deploy your plot against Me now (fa-kīdūn)!",
    lexicon: "فَكِيدُونِ: absolute divine challenge exposing total creaturely helplessness.",
    core_bn: "অতএব তোমাদের কোনো কৌশল থাকলে আমার বিরুদ্ধে প্রয়োগ করো!",
    core_en: "So if you have a plan, then plan against Me."
  },
  40: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: inescapable reality upon the collapse of human plots.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  41: {
    bn: "নিশ্চয়ই মুত্তাকী ও আল্লাহ-সচেতন ব্যক্তিরা থাকবে শান্তিময় ছায়া ও প্রবহমান ঝরনাধারার মাঝে (ইন্নাল মুত্তাক্বীনা ফী যিলা-লিঁও ওয়া ‘উয়ূন - inna l-muttaqīna fī ẓilāliw wa-‘uyūn),",
    en: "Indeed, the reverent and conscious will abide amid refreshing shades and flowing springs (fī ẓilāliw wa-‘uyūn),",
    lexicon: "فِي ظِلَالٍ وَعُيُونٍ: optimal celestial microclimate and pristine hydro-reserves.",
    core_bn: "মুত্তাকীরা থাকবে শীতল ছায়ায় এবং ঝরনাধারার মাঝে,",
    core_en: "Indeed, the righteous will be among shades and springs"
  },
  42: {
    bn: "এবং মনোপুত বিচিত্র ফলমূলের প্রাচুর্যে যা কিছু তারা কামনা করে (ওয়া ফাওয়া-কিহা মিম্মা- ইয়্যাশতাহূন - wa-fawākiha mimmā yashtahūn)।",
    en: "And fruits of every variety that their souls genuinely desire (wa-fawākiha mimmā yashtahūn).",
    lexicon: "مِمَّا يَشْتَهُونَ: tailored bio-nutritional abundance satisfying all human desires.",
    core_bn: "এবং তাদের বাঞ্ছিত ফলমূলের মাঝে।",
    core_en: "And fruits from whatever they desire,"
  },
  43: {
    bn: "তাদের বলা হবে: ‘তোমরা তৃপ্তি ও আনন্দের সাথে খাও এবং পান করো (কুলূ ওয়াশরাবূ হানী'আম - kulū wash-rabū hanī’ā), তোমরা পৃথিবীতে যা কিছু সৎকর্ম সম্পাদন করেছিলে তার বিনিময়ে’ (বিমা- কুনতুম তা‘মালূন - bimā kuntum ta‘malūn)।",
    en: "Eat and drink with wholesome delight and satisfaction (kulū wash-rabū hanī’ā) for that which you used to do in righteous practice (bimā kuntum ta‘malūn).",
    lexicon: "بِمَا كُنتُمْ تَعْمَلُونَ: strict causal correlation between moral work and transcendent reward.",
    core_bn: "‘তোমরা যা করতে তার বিনিময়ে তৃপ্তির সাথে খাও ও পান করো।’",
    core_en: "[Being told], 'Eat and drink in satisfaction for what you used to do.'"
  },
  44: {
    bn: "নিশ্চয়ই আমরা এভাবেই সৎকর্মশীল মুহসিনদের যথাযথ প্রতিদান প্রদান করে থাকি (ইন্না- কাযা-লিকা নাজযিল মুহসিনীন - innā kadhālika najzi l-muḥsinīn)।",
    en: "Indeed, thus do We reward those who pursue excellence and moral perfection (al-muḥsinīn).",
    lexicon: "الْمُحْسِنِينَ: those who practice beneficence and moral perfection.",
    core_bn: "এভাবেই আমি সৎকর্মশীলদের পুরস্কৃত করি।",
    core_en: "Indeed, We thus reward the doers of good."
  },
  45: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: contrast between the triumphant righteous and defeated deniers.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  46: {
    bn: "তোমরা অল্প কিছুকাল পার্থিব ভোগ-বিলাসে আহার করো এবং উপভোগ করে নাও (কুলূ ওয়া তামাত্তা‘ঊ ক্বালীলা - kulū wa-tamatta‘ū qalīlā); নিশ্চয়ই তোমরা অপরাধী পাপাচারী (ইন্নাকুম মুজরিমূন - innakum mujrimūn)।",
    en: "Eat and enjoy your brief temporal luxuries for a little while (tamatta‘ū qalīlā); indeed, you are persistent criminals (innakum mujrimūn).",
    lexicon: "تَمَتَّعُوا قَلِيلًا: ephemeral material consumption preceding definitive reckoning.",
    core_bn: "তোমরা অল্প কিছুকাল খেয়ে নাও ও উপভোগ করো; নিশ্চয়ই তোমরা অপরাধী।",
    core_en: "[O disbelievers], eat and enjoy yourselves a little; indeed, you are criminals."
  },
  47: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: final reckoning for those who chose hedonism over justice.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  48: {
    bn: "আর যখন তাদেরকে বলা হয়: ‘তোমরা আল্লাহর সমীপে রুকূ করো ও বিনীতভাবে নত হও’ (ওয়া ইযা- ক্বীলা লাহুমুরকা‘ঊ - wa-idhā qīla lahumu rka‘ū), তখন তারা রুকূ করে না এবং বিনত হয় না (লা- ইয়ারকা‘ঊন - lā yarka‘ūn)।",
    en: "And when it is said unto them: 'Bow down in humble reverence before the Sovereign Creator' (irka‘ū), they stubbornly refuse to bow (lā yarka‘ūn).",
    lexicon: "لَا يَرْكَعُونَ: somatic and ideological refusal to submit to objective truth.",
    core_bn: "যখন তাদের বলা হয় রুকূ করো, তখন তারা রুকূ করে না।",
    core_en: "And when it is said to them, 'Bow [in prayer],' they do not bow."
  },
  49: {
    bn: "সেদিন চরম দুর্ভোগ ও ধ্বংস সত্য অস্বীকারকারীদের জন্য (ওয়াইলুঁই ইয়াওমা'ইযিল লিলমুকাযযিবীন - wayluy yawma’idhil lil-mukadhdhibīn)!",
    en: "Woe on that Day to the persistent falsifiers and truth-deniers (wayluy yawma’idhil lil-mukadhdhibīn)!",
    lexicon: "وَيْلٌ: absolute condemnation of stubborn arrogance.",
    core_bn: "সেদিন দুর্ভোগ সত্য অস্বীকারকারীদের জন্য!",
    core_en: "Woe, that Day, to the deniers."
  },
  50: {
    bn: "অতএব এই পরম ঐশী বাণীর পর তারা আর কোন্ কথায় বিশ্বাস স্থাপন করবে (ফাবি-আইয়ি হাদীছিম বা‘দাহূ ইউ'মিনূন - fa-bi-ayyi ḥadīthim ba‘dahū yu’minūn)?",
    en: "In what discourse, message, or scientific truth after this divine revelation will they then believe (fa-bi-ayyi ḥadīthim ba‘dahū yu’minūn)?",
    lexicon: "فَبِأَيِّ حَدِيثٍ بَعْدَهُ: the ultimate rhetorical epistemological reduction: if this consummate, empirical, and sublime Quran is rejected, no human philosophy can ever guide them.",
    core_bn: "তাহলে এর পর আর কোন্ কথায় তারা ঈমান আনবে?",
    core_en: "Then in what statement after the Qur'an will they believe?"
  }
};

updateSurah(76, s76);
updateSurah(77, s77);

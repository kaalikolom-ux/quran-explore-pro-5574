const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../public/data/quran/surahs/49.json');
const surah = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const updates = {
  2: {
    bn: "হে বিশ্বাসীগণ! তোমরা তোমাদের কণ্ঠস্বরকে নবীর কণ্ঠস্বরের ওপর উচ্চ করো না (লা তারফা'ঊ আসওয়াতাকুম ফাওক্বা সাওতিন নাবিয়্যি - lā tarfa'ū aṣwātakum fawqa ṣawti n-nabiyyi), এবং নিজেদের মধ্যে যেভাবে উচ্চৈঃস্বরে কথা বলো তাঁর সাথে সেভাবে উচ্চৈঃস্বরে কথা বলো না (ওয়া লা তাজহারূ লাহূ বিল ক্বাওলি কাজাহরি বা'দিকুম লিবা'দ - wa-lā tajharū lahū bil-qawli ka-jahri ba'ḍikum li-ba'ḍ), পাছে তোমাদের সকল সৎকর্ম ও প্রচেষ্টা সম্পূর্ণরূপে নিষ্ফল হয়ে যায় (আন তাহবাতা আ'মালুকুম - an taḥbaṭa a'mālukum) অথচ তোমরা উপলব্ধিও করতে পারবে না (ওয়া আনতুম লা তাশ'উরূন - wa-antum lā tash'urūn)।",
    en: "O you who believe! Elevate not your vocal frequencies above the voice of the Prophet, nor address him in loud decibels as you vocalize loudly among one another, lest your operational endeavors be nullified while you remain entirely oblivious.",
    core_bn: "শ্রদ্ধাশীল যোগাযোগ শিষ্টাচার এবং নেতিবাচক আচরণে কর্মের অসারতা",
    core_en: "Vocal frequency calibration and psychological deference preserving operational merit",
    meta_bn: "নেতৃত্ব ও সম্মানিত ব্যক্তিবর্গের সাথে কথা বলার সময় কণ্ঠস্বরের শালীনতা বজায় রাখা উচ্চ সামাজিক শিষ্টাচারের নির্দেশক।",
    meta_en: "Acoustic and social ergonomics: vocal frequency elevation signals cognitive dominance; maintaining lower amplitude preserves institutional hierarchy and prevents operational erasure.",
    lexicon: "لَا تَرْفَعُوا أَصْوَاتَكُمْ: do not raise your voices; لَا تَجْهَرُوا لَهُ بِالْقَوْلِ: do not be loud to him in speech; أَن تَحْبَطَ أَعْمَالُكُمْ: lest your deeds be rendered void."
  },
  4: {
    bn: "নিশ্চয় যারা প্রাচীরঘেরা ব্যক্তিগত কক্ষের পেছন থেকে আপনাকে উচ্চৈঃস্বরে আহ্বান করে (ইউনাদূনাকা মিও ওয়ারা'ইল হুজুরাত - yunādūnaka miw warā'i l-ḥujurāt), তাদের অধিকাংশই বুদ্ধি ও কাণ্ডজ্ঞান প্রয়োগ করে না (আকছারুহুম লা ইয়া'ক্বিলূন - aktharuhum lā ya'qilūn)।",
    en: "Indeed, those who shout callously at you from behind the private domestic chambers—the vast majority of them lack discerning intelligence and cognitive refinement.",
    core_bn: "ব্যক্তিগত গোপনীয়তার মর্যাদা ও অবিবেচকের মতো আচরণের অজ্ঞতা",
    core_en: "Boundary ethics: respect for private spatial sanctuaries versus crude uncalibrated behavior",
    meta_bn: "ব্যক্তির পারিবারিক জীবনের গোপনীয়তা ও বিশ্রামের সময়কে সম্মান জানানো বুদ্ধিবৃত্তিক পরিপক্বতা ও সামাজিক শালীনতার অবিচ্ছেদ্য অঙ্গ।",
    meta_en: "Spatial boundary protocol: intrusion upon private psychological sanctuaries (al-Hujurat) reveals severe lack of emotional and social intelligence (La Ya'qilun).",
    lexicon: "مِن وَرَاءِ الْحُجُرَاتِ (miw warā'i l-ḥujurāt): from behind the private chambers/rooms; لَا يَعْقِلُونَ (lā ya'qilūn): do not apply intellect/reason."
  },
  6: {
    bn: "হে বিশ্বাসীগণ! যদি কোনো সত্যত্যাগী বা অনির্ভরযোগ্য ব্যক্তি তোমাদের কাছে কোনো গুরুত্বপূর্ণ তথ্য বা সংবাদ নিয়ে আসে (ইন জা-আকুম ফাসিক্বুম বিনাবা'ইন - in jā'akum fāsiqum bi-naba'in), তবে তোমরা পুঙ্খানুপুঙ্খভাবে তার সত্যতা যাচাই ও গবেষণা করো (ফাতাবাইয়ানূ - fa-tabayyanū), যাতে অজ্ঞতাবশত কোনো সম্প্রদায়ের ওপর আঘাত না করে বসো (আন তুসীবূ ক্বাওমাম বিজাহালাহ - an tuṣībū qawmam bi-jahālah), যার ফলে তোমাদের কৃতকর্মের জন্য তোমাদেরকে পরবর্তীতে চিরকাল অনুতপ্ত হতে হয় (ফাতুসবিহূ 'আলা মা ফা'আলতুম নাদিমীন - fa-tuṣbiḥū 'alā mā fa'altum nādimīn)।",
    en: "O you who believe! If an untrustworthy or corrupt entity brings you an intelligence report, scrutinize, investigate, and verify its empirical authenticity, lest you inflict catastrophic harm upon a community through ignorance, and subsequently become consumed by agonizing remorse over what you executed.",
    core_bn: "তথ্য যাচাইয়ের বৈজ্ঞানিক ফিল্টার (ফাতাবাইয়ানু) এবং বিভ্রান্তি রোধ",
    core_en: "Epistemic verification protocol (Fatabayyanu): empirical auditing of information inputs to prevent catastrophic errors",
    meta_bn: "যেকোনো সংবাদ পাওয়ার পর অন্ধভাবে বিশ্বাস বা শেয়ার না করে তার উৎস ও প্রমাণের সত্যতা নিশ্চিত করা কুরআনের এক মৌলিক বৈজ্ঞানিক ও তথ্যপ্রযুক্তিগত নীতিমালা।",
    meta_en: "Information hygiene and threat mitigation: unverified data from non-validated nodes (Fasiq) must undergo rigorous multi-point verification (Fatabayyanu) to avoid fatal system actions.",
    lexicon: "فَاسِقٌ بِنَبَإٍ (fāsiqum bi-naba'): an untrustworthy person with news/intelligence; فَتَبَيَّنُوا (fa-tabayyanū): verify, investigate, scrutinize; نَادِمِينَ (nādimīn): regretful, remorseful."
  },
  11: {
    bn: "হে বিশ্বাসীগণ! কোনো সম্প্রদায় যেন অপর কোনো সম্প্রদায়কে নিয়ে উপহাস ও ব্যঙ্গ-বিদ্রূপ না করে (লা ইয়াসখার ক্বাওমুম মিন ক্বাওমিন - lā yaskhar qawmum min qawm); হতে পারে তারা বিদ্রূপকারীদের চেয়ে অনেক বেশি উৎকৃষ্ট (আসায় আইঁ ইয়াকূনূ খাইরাম মিনহুম - 'asā ay yakūnū khayram minhum); এবং নারীরাও যেন অন্যান্য নারীদের উপহাস না করে, হতে পারে তারা বিদ্রূপকারিণীদের চেয়ে অধিকতর উত্তম (আসায় আইঁ ইয়াকুন্না খাইরাম মিনহুন্না - 'asā ay yakunna khayram minhunna); আর তোমরা নিজেদের একে অন্যকে দোষারোপ বা অবমাননা করো না (ওয়া লা তালমিযূ আনফুসাকুম - wa-lā talmizū anfusakum), এবং একে অপরকে অপমানজনক মন্দ উপাধিতে ভূষিত করে ডেকো না (ওয়া লা তানাবাযূ বিল-আলক্বাব - wa-lā tanābazū bil-alqāb); ঈমান আনার পর অবাধ্যতামূলক মন্দ নাম ব্যবহার করা কতই না নিকৃষ্ট (বি'সাল ইস্মুল ফুসূকু বা'দাল ঈমান - bi'sa l-ismu l-fusūqu ba'da l-īmān)! আর যারা এই স্বভাব বর্জন করে অনুতপ্ত হয়ে ফিরে আসে না, তারাই মূলত অবিচারকারী অত্যাচারী (ওয়া মাল লাম ইয়াতুব ফা-উলা'ইকা হুমুজ় জ়ালিমূন - wa-mal lam yatub fa-ulā'ika humu ẓ-ẓālimūn)।",
    en: "O you who believe! Let not one social group deride or ridicule another social group; it may well be that the ridiculed are far superior to the mockers. Nor let women ridicule other women; it may well be that the ridiculed are superior to the deriders. And defame not yourselves, nor assign derogatory nicknames to one another. How foul is the classification of systemic defiance following the integration of faith! And whoever does not turn in repentance—those are the confirmed unjust oppressors.",
    core_bn: "সামাজিক উপহাস, দোষারোপ ও অপমানজনক উপাধি নিষিদ্ধকরণ",
    core_en: "Absolute prohibition of collective mockery, interpersonal defamation, and derogatory labeling",
    meta_bn: "কারও জাত, বর্ণ, শারীরিক গঠন বা সামাজিক অবস্থান নিয়ে ঠাট্টা করা সামাজিক সম্প্রীতি ধ্বংস করে; পারস্পরিক সম্মানবোধই একটি সুস্থ ও সভ্য সমাজের ভিত্তি।",
    meta_en: "Socio-relational optimization: eliminating malicious sarcasm (Sakhara), covert defamation (Lamaza), and pejorative labeling (Tanabaza) protects collective psychological safety.",
    lexicon: "لَا يَسْخَرْ (lā yaskhar): let not deride/mock; لَا تَلْمِزُوا (lā talmizū): do not defame/slander; لَا تَنَابَزُوا بِالْأَلْقَابِ: do not call one another by offensive nicknames; بِئْسَ الِاسْمُ الْفُسُوقُ: wretched is the name of disobedience."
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

// Clean any bracket remnants across all ayahs in Surah 49
for (const a of surah.ayahs) {
  if (a.modern_translation_bn) {
    a.modern_translation_bn = a.modern_translation_bn.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
  if (a.modern_translation_en) {
    a.modern_translation_en = a.modern_translation_en.replace(/\[\d+\]/g, '').replace(/\[.*?\]/g, '').replace(/\s{2,}/g, ' ').trim();
  }
}

fs.writeFileSync(filePath, JSON.stringify(surah, null, 2), 'utf8');
console.log(`Successfully updated ${count} ayahs in Surah 49.`);

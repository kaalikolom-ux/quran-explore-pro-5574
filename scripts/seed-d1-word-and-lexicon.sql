-- scripts/seed-d1-word-and-lexicon.sql
-- Seed initial scientific word translations and lexicon entries into Cloudflare D1 SQLite

-- 1. Word-by-Word Translations for Surah 110 (An-Nasr)
INSERT INTO word_translations (id, surah, ayah, word_position, word_arabic, transliteration, root, mode, meaning, notes)
VALUES
  ('110:1:3:scientific', 110, 1, 3, 'نَصْرُ', 'naṣru', 'نصر', 'scientific', 'সিস্টেম সাপোর্ট / বুস্টিং ডেটা', 'ব্যাক-এন্ড থেকে পাঠানো আনলিমিটেড রিসোর্স বা কম্পাইলিং পাওয়ার'),
  ('110:1:4:scientific', 110, 1, 4, 'ٱللَّهِ', 'l-lahi', 'اله', 'scientific', 'সেন্ট্রাল সার্ভার / আল্লাহর', 'মহাজাগতিক মূল সেন্ট্রাল সার্ভার'),
  ('110:1:5:scientific', 110, 1, 5, 'وَٱلْفَتْحُ', 'wal-fatḥu', 'فتح', 'scientific', 'নেটওয়ার্ক আনলকিং ও ফায়ারওয়াল ডিক্রিপশন', 'লোকাল নেটওয়ার্কের ফায়ারওয়াল ভেঙে সিস্টেম উন্মুক্ত করা'),
  ('110:2:3:scientific', 110, 2, 3, 'يَدْخُلُونَ', 'yadkhulūna', 'دخل', 'scientific', 'ডাটা-প্যাকেট ইনজেকশন ও নোড রেজিস্ট্রি', 'ব্রেন প্রসেসরগুলো পিউর ওওএসের সাথে সিঙ্ক হওয়া'),
  ('110:2:5:scientific', 110, 2, 5, 'دِينِ', 'dīni', 'دين', 'scientific', 'লাইফ-অপারেটিং সিস্টেম', 'গ্লোবাল লাইফ অপারেটিং সিস্টেম'),
  ('110:2:7:scientific', 110, 2, 7, 'أَفْوَاجًۭا', 'afwājan', 'فوج', 'scientific', 'মাস-ইন্টিগ্রেশন ও গণ-সংযুক্তি', 'ম্যাসিভ ডাটা প্যাকেট ক্লাস্টার'),
  ('110:3:1:scientific', 110, 3, 1, 'فَسَبِّحْ', 'fasabbiḥ', 'سبح', 'scientific', 'সিগন্যাল ফ্রিকোয়েন্সি রিফাইন ও ব্রডকাস্ট', 'মূল রুট ডিরেক্টরির সিগন্যাল টিউনিং'),
  ('110:3:2:scientific', 110, 3, 2, 'بِحَمْدِ', 'biḥamdi', 'حمد', 'scientific', 'মেইন সার্ভারের রুট প্রশংসায়', 'সেন্ট্রাল সিস্টেমের পারফেকশনের স্বীকৃতি'),
  ('110:3:4:scientific', 110, 3, 4, 'وَٱسْتَغْفِرْهُ', 'wa-is''taghfir''hu', 'غفر', 'scientific', 'এরর ক্লিনিং রিকোয়েস্ট / ক্ষমা', 'অবশিষ্টাংশ এরর বা ল্যাগিং ফাইল ক্লিন করার রিকোয়েস্ট প্যাকেট'),
  ('110:3:7:scientific', 110, 3, 7, 'تَوَّابًۢا', 'tawwāban', 'توب', 'scientific', 'সিস্টেম রিসেট ও ডাটা রিস্টোরেশন প্রটোকল', 'নোডের সিস্টেম রিসেট গ্রহণকারী')
ON CONFLICT(surah, ayah, word_position, mode) DO UPDATE SET
  meaning = excluded.meaning,
  notes = excluded.notes,
  updated_at = datetime('now');

-- 2. Lexicon Entries for Scientific Terms
INSERT INTO lexicon_entries (id, root, arabic_word, mode, title_bn, title_en, meaning_bn, details_bn, references_text, surah, ayah)
VALUES
  ('root_nasr_scientific', 'نصر', 'نَصْرُ اللَّهِ', 'scientific', 'সিস্টেম বুস্টিং ও ডাটা সাপোর্ট (System Boosting & Data Support)', 'System Boosting', 'ইনফরমেশন থিওরির ভাষায় নাসরুল্লাহ হলো ব্যাক-এন্ড থেকে পাঠানো আনলিমিটেড রিসোর্স বা কম্পাইলিং পাওয়ার।', 'রিসিভার ইন্টারফেসের (রাসুলের) লজিক্যাল আর্কিটেকচারকে ব্যাক-এন্ড বুস্টিং ডেটার মাধ্যমে শক্তিশালী করার প্রটোকল।', 'সূরা আন-নাসর (১১০:১)', 110, 1),
  ('root_fath_scientific', 'فتح', 'وَالْفَتْحُ', 'scientific', 'ফায়ারওয়াল ডিক্রিপশন ও আনলকিং (Firewall Decryption & Unlocking)', 'Firewall Decryption', 'কুযুক্তি দ্বারা লক বা এনক্রিপ্ট হয়ে থাকা নেটওয়ার্ক ফায়ারওয়াল ভেঙে সিস্টেম উন্মুক্ত করা।', 'দীর্ঘদিন ধরে ম্যালওয়্যার দ্বারা এনক্রিপ্ট হয়ে থাকা লোকাল নেটওয়ার্কের ফায়ারওয়াল ভেঙে ডিক্রিপ্ট করা।', 'সূরা আন-নাসর (১১০:১)', 110, 1),
  ('root_deen_scientific', 'دين', 'دِينِ اللَّهِ', 'scientific', 'গ্লোবাল লাইফ অপারেটিং সিস্টেম (Life Operating System)', 'Global Life Operating System', 'সৃষ্টিকর্তা কর্তৃক ডিজাইনকৃত মহাজাগতিক ও মানবিক জীবন পরিচালনার পরম এলগরিদম ও পিউর ওএস।', 'কগনিটিভ লেভেলে মানুষের ব্রেন প্রসেসরগুলো যখন পিউর ওওএসের ডাটাবেজের সাথে নিজেদের সিঙ্ক করে নেয়।', 'সূরা আন-নাসর (১১০:২)', 110, 2),
  ('root_fawj_scientific', 'فوج', 'أَفْوَاجًا', 'scientific', 'মাস ডাটা প্যাকেট ও গণ-সংযুক্তি (Mass Data Packets & Node Registry)', 'Mass Data Packets', 'বিচ্ছিন্ন একক নোড নয়, বরং পুরো ক্লাস্টার একযোগে পরম লাইফ-অ্যালগরিদমের ফায়ারওয়ালে যুক্ত হওয়া।', 'হিউম্যান নোডগুলো ব্যাক-টু-ব্যাক ডাটা-প্যাকেটের মতো আইডি রেজিস্ট্রি করে গণ-সংযুক্ত হওয়া।', 'সূরা আন-নাসর (১১০:২)', 110, 2),
  ('root_tawb_scientific', 'توب', 'تَوَّابًا', 'scientific', 'সিস্টেম রিসেট ও রিস্টোরেশন প্রটোকল (System Reset & Restoration Protocol)', 'System Reset & Restoration', 'প্রতিটি নোডের সিস্টেম রিসেট, রি-স্টার্ট এবং ডেটা-রিস্টোরেশন প্রটোকল রিয়েল টাইমে অ্যাক্সেপ্ট করা।', 'ক্লায়েন্ট প্রসেসরে রান হওয়া যেকোনো এরর বা ল্যাগিং ফাইল ক্লিন করার পর সেন্ট্রাল সার্ভার কর্তৃক ইনস্ট্যান্ট রিস্টোরেশন।', 'সূরা আন-নাসর (১১০:৩)', 110, 3),
  ('root_rataq_scientific', 'رتق', 'رَتْقًا', 'scientific', 'মহাবিশ্বের সৃষ্টি ও আদি একক অবস্থা (Cosmic Singularity)', 'Cosmic Singularity', 'আসমান ও জমিনের একটি একক পিণ্ডে ওতপ্রোতভাবে মিশে থাকার বৈজ্ঞানিক অবস্থা।', 'কুরআনের ২১:৩০ আয়াতে রতক শব্দটি বিগ ব্যাং তত্ত্বের আদি একক মহাজাগতিক অবস্থা নির্দেশ করে।', 'সূরা আল-আম্বিয়া (২১:৩০)', 21, 30),
  ('root_alaq_scientific', 'علق', 'عَلَق', 'scientific', 'মানব ভ্রূণতত্ত্ব ও প্রাথমিক ভ্রূণাবস্থা (Embryonic Implantation)', 'Embryonic Implantation', 'জরায়ুর দেয়ালে জোঁকের ন্যায় আঁকড়ে থাকা ঝুলন্ত প্রাথমিক ভ্রূণাবস্থা।', 'মাইক্রোস্কোপিক ভ্রূণতত্ত্বের আবিষ্কার অনুযায়ী জরায়ুর গায়ে সংলগ্ন রক্তপিণ্ড।', 'সূরা আল-আলাক (৯৬:২), আল-মুমিনুন (২৩:১৪)', 96, 2),
  ('root_hadid_scientific', 'حدد', 'الْحَدِيدَ', 'scientific', 'লোহার মহাজাগতিক উৎপত্তি (Extraterrestrial Origin of Iron)', 'Cosmic Iron Origin', 'পৃথিবীর বাইরে সুপারনোভা বিস্ফোরণ থেকে পৃথিবীতে লোহা বর্ষণের মহাজাগতিক বাস্তবতা।', 'কুরআনের ৫৭:২৫ আয়াতে আনযালনা (অবতীর্ণ করেছি) শব্দটি অতিজাগতিক উৎস নির্দেশ করে।', 'সূরা আল-হাদীদ (৫৭:২৫)', 57, 25),
  ('root_maraj_scientific', 'مرج', 'مَرَجَ الْبَحْرَيْنِ', 'scientific', 'সমুদ্রের অদৃশ্য ঘনত্বের প্রাচীর (Oceanographic Barrier)', 'Oceanographic Barrier', 'দুই সাগরের মিলনস্থলে অদৃশ্য ঘনত্বের প্রাচীর যা তারা অতিক্রম করে না।', 'পানির ঘনত্ব, লবণাক্ততা ও তাপমাত্রার পার্থক্যের কারণে দুই সমুদ্রের মাঝে অদৃশ্য পর্দা বজায় থাকে।', 'সূরা আর-রাহমান (৫৫:১৯-২০), আল-ফুরকান (২৫:৫৩)', 55, 19),
  ('root_wasa_scientific', 'وسع', 'مُوسِعُونَ', 'scientific', 'মহাবিশ্বের অবিরাম সম্প্রসারণ (Continuous Cosmic Expansion)', 'Continuous Cosmic Expansion', 'আল্লাহ তায়ালা মহাবিশ্বকে নিরন্তর সম্প্রসারিত করে চলেছেন।', 'এডউইন হাবলের আবিষ্কৃত Expanding Universe থিওরির মূল স্তম্ভ কুরআনের ৫১:৪৭ আয়াতে উল্লেখিত।', 'সূরা আজ-যারিয়াত (৫১:৪৭)', 51, 47)
ON CONFLICT(id) DO UPDATE SET
  root = excluded.root,
  arabic_word = excluded.arabic_word,
  mode = excluded.mode,
  title_bn = excluded.title_bn,
  title_en = excluded.title_en,
  meaning_bn = excluded.meaning_bn,
  details_bn = excluded.details_bn,
  references_text = excluded.references_text,
  surah = excluded.surah,
  ayah = excluded.ayah,
  updated_at = datetime('now');

-- Cloudflare D1 (SQLite) Schema for Quran Explore Pro

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name_bn TEXT NOT NULL,
  name_en TEXT,
  slug TEXT UNIQUE NOT NULL,
  description_bn TEXT,
  description_en TEXT,
  icon TEXT,
  color TEXT,
  is_active INTEGER DEFAULT 1,
  is_restricted INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS authors (
  id TEXT PRIMARY KEY,
  name_bn TEXT NOT NULL,
  name_en TEXT,
  bio_bn TEXT,
  bio_en TEXT,
  avatar_url TEXT,
  email TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title_bn TEXT NOT NULL,
  title_en TEXT,
  excerpt_bn TEXT,
  excerpt_en TEXT,
  content_bn TEXT,
  content_en TEXT,
  cover_image_url TEXT,
  published INTEGER DEFAULT 1,
  published_at TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  deleted_at TEXT,
  category_id TEXT,
  category_ids TEXT,
  views_count INTEGER DEFAULT 0,
  reading_time_minutes INTEGER DEFAULT 5,
  author_id TEXT,
  featured INTEGER DEFAULT 0,
  tags TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS article_reactions (
  article_id TEXT PRIMARY KEY,
  like_count INTEGER DEFAULT 0,
  love_count INTEGER DEFAULT 0,
  dislike_count INTEGER DEFAULT 0,
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  unsubscribed_at TEXT
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  is_read INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  is_public INTEGER DEFAULT 1,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  name TEXT,
  role TEXT DEFAULT 'user',
  avatar_url TEXT,
  provider TEXT DEFAULT 'email',
  totp_secret TEXT,
  totp_enabled INTEGER DEFAULT 0,
  backup_codes TEXT,
  phone TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  article_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  content TEXT NOT NULL,
  parent_id TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_preferences (
  user_id TEXT PRIMARY KEY,
  prefs_json TEXT NOT NULL,
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS visitor_sessions (
  id TEXT PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  ip_address TEXT NOT NULL,
  country TEXT,
  city TEXT,
  user_agent TEXT,
  device_type TEXT DEFAULT 'desktop',
  browser TEXT,
  os TEXT,
  initial_path TEXT DEFAULT '/',
  current_path TEXT DEFAULT '/',
  page_views INTEGER DEFAULT 1,
  visited_pages TEXT DEFAULT '[]',
  first_seen_at TEXT DEFAULT (datetime('now')),
  last_active_at TEXT DEFAULT (datetime('now')),
  duration_seconds INTEGER DEFAULT 0,
  is_online INTEGER DEFAULT 1,
  referrer TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS verse_translations (
  id TEXT PRIMARY KEY,
  surah INTEGER NOT NULL,
  ayah INTEGER NOT NULL,
  lang TEXT NOT NULL,
  text TEXT NOT NULL,
  note TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ayah_metadata (
  surah INTEGER NOT NULL,
  ayah INTEGER NOT NULL,
  meta_bn TEXT,
  meta_en TEXT,
  updated_at TEXT DEFAULT (datetime('now')),
  PRIMARY KEY (surah, ayah)
);

CREATE TABLE IF NOT EXISTS word_translations (
  id TEXT PRIMARY KEY,
  surah INTEGER NOT NULL,
  ayah INTEGER NOT NULL,
  word_position INTEGER NOT NULL,
  word_arabic TEXT NOT NULL,
  transliteration TEXT,
  root TEXT,
  mode TEXT NOT NULL, -- 'conventional', 'explorer', 'scientific'
  meaning TEXT NOT NULL,
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS lexicon_entries (
  id TEXT PRIMARY KEY,
  root TEXT NOT NULL,
  arabic_word TEXT,
  mode TEXT NOT NULL, -- 'classical', 'explorer', 'scientific'
  title_bn TEXT NOT NULL,
  title_en TEXT,
  meaning_bn TEXT NOT NULL,
  meaning_en TEXT,
  details_bn TEXT,
  references_text TEXT,
  surah INTEGER,
  ayah INTEGER,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ayah_lexicon_rows (
  id TEXT PRIMARY KEY,
  surah INTEGER NOT NULL,
  ayah INTEGER NOT NULL,
  word_position INTEGER NOT NULL,
  arabic TEXT NOT NULL,
  root TEXT,
  mode TEXT NOT NULL, -- 'conventional', 'modern', 'scientific'
  meaning_bn TEXT NOT NULL,
  meaning_en TEXT,
  grammar_note TEXT,
  scientific_note TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Fast query indices
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published, deleted_at);
CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id);
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_last_active ON visitor_sessions(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_ip ON visitor_sessions(ip_address);
CREATE INDEX IF NOT EXISTS idx_comments_article_id ON comments(article_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_verse_trans_lookup ON verse_translations(surah, ayah, lang);
CREATE INDEX IF NOT EXISTS idx_verse_trans_surah ON verse_translations(surah);
CREATE INDEX IF NOT EXISTS idx_ayah_meta_surah ON ayah_metadata(surah);
CREATE UNIQUE INDEX IF NOT EXISTS idx_word_trans_lookup ON word_translations(surah, ayah, word_position, mode);
CREATE INDEX IF NOT EXISTS idx_word_trans_surah_ayah ON word_translations(surah, ayah);
CREATE INDEX IF NOT EXISTS idx_word_trans_mode ON word_translations(mode);
CREATE INDEX IF NOT EXISTS idx_lexicon_root ON lexicon_entries(root);
CREATE INDEX IF NOT EXISTS idx_lexicon_mode ON lexicon_entries(mode);
CREATE INDEX IF NOT EXISTS idx_lexicon_surah_ayah ON lexicon_entries(surah, ayah);
CREATE UNIQUE INDEX IF NOT EXISTS idx_ayah_lexicon_lookup ON ayah_lexicon_rows(surah, ayah, word_position, mode);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_surah_ayah ON ayah_lexicon_rows(surah, ayah);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_mode ON ayah_lexicon_rows(mode);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_root ON ayah_lexicon_rows(root);

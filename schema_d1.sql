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

-- Fast query indices (synchronized with scripts/d1-optimize-indexes.sql)
CREATE INDEX IF NOT EXISTS idx_articles_pub_del_created ON articles(published, deleted_at, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_pub_del_published_at ON articles(published, deleted_at, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_pub_del_event_ts ON articles(published, deleted_at, replace(substr(COALESCE(updated_at, published_at, created_at), 1, 19), 'T', ' ') DESC);
CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id);
CREATE INDEX IF NOT EXISTS idx_articles_author_published ON articles(author_id, published, deleted_at, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_category_published ON articles(category_id, published, deleted_at, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_categories_active_sort ON categories(is_active, sort_order ASC, name_bn ASC);
CREATE INDEX IF NOT EXISTS idx_authors_active ON authors(is_active);
CREATE INDEX IF NOT EXISTS idx_users_email_lower_role ON users(LOWER(email), role);
CREATE INDEX IF NOT EXISTS idx_sessions_token_user_expires ON sessions(token, user_id, expires_at);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_newsletter_active_email ON newsletter_subscribers(is_active, email);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_last_active ON visitor_sessions(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_online_active ON visitor_sessions(last_active_at DESC) WHERE is_online = 1;
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_ip ON visitor_sessions(ip_address);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_created ON bookmarks(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_kind_surah_ayah ON bookmarks(user_id, kind, surah, ayah);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_kind_article ON bookmarks(user_id, kind, article_id);
CREATE INDEX IF NOT EXISTS idx_comments_article_created ON comments(article_id, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id) WHERE parent_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_unread ON contact_messages(is_read, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_verse_trans_lookup ON verse_translations(surah, ayah, lang);
CREATE INDEX IF NOT EXISTS idx_verse_trans_updated ON verse_translations(COALESCE(updated_at, created_at) DESC, surah, ayah);
CREATE INDEX IF NOT EXISTS idx_ayah_meta_updated ON ayah_metadata(replace(substr(updated_at, 1, 19), 'T', ' ') DESC) WHERE updated_at IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_word_trans_lookup ON word_translations(surah, ayah, word_position, mode);
CREATE INDEX IF NOT EXISTS idx_word_trans_mode_pos ON word_translations(mode, surah ASC, ayah ASC, word_position ASC);
CREATE INDEX IF NOT EXISTS idx_word_trans_root ON word_translations(root) WHERE root IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_word_trans_updated ON word_translations(updated_at DESC, surah, ayah) WHERE updated_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_lexicon_root_mode_surah_ayah ON lexicon_entries(root, mode ASC, surah ASC, ayah ASC);
CREATE INDEX IF NOT EXISTS idx_lexicon_mode_root_surah_ayah ON lexicon_entries(mode ASC, root ASC, surah ASC, ayah ASC);
CREATE INDEX IF NOT EXISTS idx_lexicon_surah_ayah_mode ON lexicon_entries(surah ASC, ayah ASC, mode ASC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_ayah_lexicon_lookup ON ayah_lexicon_rows(surah, ayah, word_position, mode);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_mode_pos ON ayah_lexicon_rows(mode, surah ASC, ayah ASC, word_position ASC);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_root ON ayah_lexicon_rows(root);
CREATE INDEX IF NOT EXISTS idx_ayah_lexicon_updated ON ayah_lexicon_rows(updated_at DESC, surah, ayah) WHERE updated_at IS NOT NULL;

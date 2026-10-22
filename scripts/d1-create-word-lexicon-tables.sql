-- scripts/d1-create-word-lexicon-tables.sql
-- Cloudflare D1 (SQLite) Tables for Multi-Mode Word-by-Word & Lexicon System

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

CREATE UNIQUE INDEX IF NOT EXISTS idx_word_trans_lookup 
ON word_translations(surah, ayah, word_position, mode);

CREATE INDEX IF NOT EXISTS idx_word_trans_surah_ayah 
ON word_translations(surah, ayah);

CREATE INDEX IF NOT EXISTS idx_word_trans_mode 
ON word_translations(mode);

-- Lexicon Entries Table for Classical, Explorer, and Scientific Lexicons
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

CREATE INDEX IF NOT EXISTS idx_lexicon_root 
ON lexicon_entries(root);

CREATE INDEX IF NOT EXISTS idx_lexicon_mode 
ON lexicon_entries(mode);

CREATE INDEX IF NOT EXISTS idx_lexicon_surah_ayah 
ON lexicon_entries(surah, ayah);

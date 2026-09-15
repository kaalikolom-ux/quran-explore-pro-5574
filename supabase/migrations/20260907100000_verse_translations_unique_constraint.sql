-- ==============================================================================
-- ADD UNIQUE CONSTRAINT ON verse_translations (surah, ayah, lang)
-- Ensures upsert with { onConflict: "surah,ayah,lang" } succeeds without error 42P10
-- ==============================================================================

CREATE UNIQUE INDEX IF NOT EXISTS idx_verse_translations_surah_ayah_lang 
  ON public.verse_translations (surah, ayah, lang);

ALTER TABLE IF EXISTS public.verse_translations
  DROP CONSTRAINT IF EXISTS verse_translations_surah_ayah_lang_key;

ALTER TABLE IF EXISTS public.verse_translations
  ADD CONSTRAINT verse_translations_surah_ayah_lang_key 
  UNIQUE USING INDEX idx_verse_translations_surah_ayah_lang;

-- ==============================================================================
-- 1. SHIFT TRANSLATION FROM SURAH 13:10 TO 13:11
-- (The translation for Ayah 11 was previously saved with ayah=10)
-- ==============================================================================
UPDATE public.verse_translations
SET ayah = 11, updated_at = now()
WHERE surah = 13 AND ayah = 10 AND lang = 'core_en';

-- ==============================================================================
-- 2. ENABLE ADMIN PERMISSIONS ON quran_verses TABLE
-- ==============================================================================
ALTER TABLE IF EXISTS public.quran_verses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on quran_verses" ON public.quran_verses;
CREATE POLICY "Allow public read on quran_verses" ON public.quran_verses FOR SELECT USING (true);

DROP POLICY IF EXISTS "admins manage quran_verses" ON public.quran_verses;
CREATE POLICY "admins manage quran_verses" ON public.quran_verses
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

-- ==============================================================================
-- 3. ENSURE verse_translations PERMISSIONS
-- ==============================================================================
ALTER TABLE IF EXISTS public.verse_translations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "verse translations readable" ON public.verse_translations;
CREATE POLICY "verse translations readable" ON public.verse_translations FOR SELECT USING (true);

DROP POLICY IF EXISTS "admins manage verse translations" ON public.verse_translations;
CREATE POLICY "admins manage verse translations" ON public.verse_translations 
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

-- ==============================================================================
-- 4. GRANT TABLE PERMISSIONS
-- ==============================================================================
GRANT SELECT ON public.quran_verses TO anon, authenticated;
GRANT ALL ON public.quran_verses TO authenticated;

GRANT SELECT ON public.verse_translations TO anon, authenticated;
GRANT ALL ON public.verse_translations TO authenticated;

-- ==============================================================================
-- FIX RLS POLICIES ON verse_translations
-- Aligns verse_translations RLS with quran_verses & ayah_metadata tables
-- Allows authenticated admins to insert, update and manage translations
-- ==============================================================================

-- 1. Enable RLS
ALTER TABLE IF EXISTS public.verse_translations ENABLE ROW LEVEL SECURITY;

-- 2. Drop old restrictive policies
DROP POLICY IF EXISTS "verse translations readable" ON public.verse_translations;
DROP POLICY IF EXISTS "admins manage verse translations" ON public.verse_translations;

-- 3. Public read policy
CREATE POLICY "verse translations readable" ON public.verse_translations 
  FOR SELECT USING (true);

-- 4. Authenticated admin manage policy (matches quran_verses & ayah_metadata)
CREATE POLICY "admins manage verse translations" ON public.verse_translations 
  FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

-- 5. Drop outdated check constraint on lang if exists (allows all 6 layers: bn_std, en_std, core_bn, core_en, bn, en, modern_bn, modern_en)
ALTER TABLE IF EXISTS public.verse_translations 
  DROP CONSTRAINT IF EXISTS verse_translations_lang_check;

-- 6. Grant permissions
GRANT SELECT ON public.verse_translations TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.verse_translations TO authenticated;
GRANT ALL ON public.verse_translations TO service_role;

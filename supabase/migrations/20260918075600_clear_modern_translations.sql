-- ==============================================================================
-- Migration: Clear Modern Translation Fields and Override Rows
-- Target Fields: 'কুরআন অন্বেষা' (modern_translation_bn) & 'Qur'an Explorer' (modern_translation_en)
-- ==============================================================================

-- 1. Clear modern translations in master quran_verses table
UPDATE public.quran_verses 
SET 
  modern_translation_bn = NULL,
  modern_translation_en = NULL,
  updated_at = now()
WHERE modern_translation_bn IS NOT NULL OR modern_translation_en IS NOT NULL;

-- 2. Delete modern translation overrides in verse_translations table
-- Note: 'bn_std' and 'en_std' (conventional translations) are preserved intact!
DELETE FROM public.verse_translations
WHERE lang IN ('bn', 'modern_bn', 'modern_translation_bn', 'en', 'modern_en', 'modern_translation_en');

-- 3. Create security definer helper function for future admin maintenance
CREATE OR REPLACE FUNCTION public.clear_all_modern_translations()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  UPDATE public.quran_verses 
  SET 
    modern_translation_bn = NULL,
    modern_translation_en = NULL,
    updated_at = now()
  WHERE modern_translation_bn IS NOT NULL OR modern_translation_en IS NOT NULL;

  DELETE FROM public.verse_translations
  WHERE lang IN ('bn', 'modern_bn', 'modern_translation_bn', 'en', 'modern_en', 'modern_translation_en');
END;
$$;

GRANT EXECUTE ON FUNCTION public.clear_all_modern_translations() TO authenticated, anon, service_role;

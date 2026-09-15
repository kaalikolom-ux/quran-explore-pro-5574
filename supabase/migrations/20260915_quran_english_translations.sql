-- ==============================================================================
-- 7 RENOWNED ENGLISH TRANSLATIONS TABLE (Corpus Quran Standards)
-- Project: Quran Explore Pro (kaalikolom-ux / wooniche.com)
-- 1. Sahih International
-- 2. Pickthall
-- 3. Yusuf Ali
-- 4. Shakir
-- 5. Muhammad Sarwar
-- 6. Mohsin Khan (Al-Hilali & Muhsin Khan)
-- 7. Arberry
-- ==============================================================================

-- 1. Create table
CREATE TABLE IF NOT EXISTS public.quran_english_translations (
  id BIGSERIAL PRIMARY KEY,
  surah INT NOT NULL,
  ayah INT NOT NULL,
  sahih_international TEXT,
  pickthall TEXT,
  yusuf_ali TEXT,
  shakir TEXT,
  muhammad_sarwar TEXT,
  mohsin_khan TEXT,
  arberry TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT quran_english_translations_surah_ayah_key UNIQUE (surah, ayah)
);

-- 2. Create Fast Query Indexes
CREATE INDEX IF NOT EXISTS idx_quran_english_translations_surah 
  ON public.quran_english_translations(surah);

CREATE INDEX IF NOT EXISTS idx_quran_english_translations_surah_ayah 
  ON public.quran_english_translations(surah, ayah);

-- 3. Automatic updated_at trigger
DROP TRIGGER IF EXISTS quran_english_translations_touch ON public.quran_english_translations;
CREATE TRIGGER quran_english_translations_touch BEFORE UPDATE ON public.quran_english_translations
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 4. Enable Row-Level Security (RLS)
ALTER TABLE public.quran_english_translations ENABLE ROW LEVEL SECURITY;

-- 5. Access Policies (Public read-only, Admin full management)
DROP POLICY IF EXISTS "quran_english_translations_public_read" ON public.quran_english_translations;
CREATE POLICY "quran_english_translations_public_read" 
  ON public.quran_english_translations 
  FOR SELECT 
  USING (true);

DROP POLICY IF EXISTS "quran_english_translations_admin_manage" ON public.quran_english_translations;
CREATE POLICY "quran_english_translations_admin_manage" 
  ON public.quran_english_translations 
  FOR ALL 
  TO authenticated 
  USING (public.has_role(auth.uid(), 'admin')) 
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 6. Grant Permissions
GRANT SELECT ON public.quran_english_translations TO anon, authenticated;
GRANT ALL ON public.quran_english_translations TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quran_english_translations TO authenticated;

-- ==============================================================================
-- Migration: Tags table creation, RLS policies, and Auth performance index
-- Date: 2026-09-24
-- ==============================================================================

-- 1. Create tags table if not exists
CREATE TABLE IF NOT EXISTS public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_bn TEXT NOT NULL,
  name_en TEXT,
  slug TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Indexes for fast tag queries and slug lookups
CREATE UNIQUE INDEX IF NOT EXISTS idx_tags_slug ON public.tags(slug);
CREATE INDEX IF NOT EXISTS idx_tags_name_bn ON public.tags(name_bn);

-- 3. Row Level Security (RLS) on tags
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;

-- Allow public read access to tags
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'tags' AND policyname = 'Allow public read access to tags'
  ) THEN
    CREATE POLICY "Allow public read access to tags" ON public.tags
      FOR SELECT USING (true);
  END IF;
END $$;

-- Allow admin full access to tags
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'tags' AND policyname = 'Allow admin full access to tags'
  ) THEN
    CREATE POLICY "Allow admin full access to tags" ON public.tags
      FOR ALL
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM public.user_roles
          WHERE user_roles.user_id = auth.uid()
          AND user_roles.role = 'admin'
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.user_roles
          WHERE user_roles.user_id = auth.uid()
          AND user_roles.role = 'admin'
        )
      );
  END IF;
END $$;

-- 4. Auth & Role verification speed optimization
-- Adding composite index on user_roles (user_id, role) ensures instant sub-millisecond check
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id_role ON public.user_roles(user_id, role);

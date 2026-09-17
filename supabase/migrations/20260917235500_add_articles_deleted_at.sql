-- Migration: Add deleted_at column to articles table for soft delete / trash
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS deleted_at timestamptz DEFAULT NULL;

-- Create index on deleted_at for fast filtering
CREATE INDEX IF NOT EXISTS idx_articles_deleted_at ON public.articles(deleted_at);

-- Policy update: Ensure public readers cannot select deleted articles
DROP POLICY IF EXISTS "published articles readable" ON public.articles;
CREATE POLICY "published articles readable" ON public.articles 
  FOR SELECT 
  USING (published = true AND deleted_at IS NULL);

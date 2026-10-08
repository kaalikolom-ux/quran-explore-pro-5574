-- Migration: Create visitor_sessions table for visitor IP & session duration tracking
CREATE TABLE IF NOT EXISTS public.visitor_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  ip_address TEXT NOT NULL,
  country TEXT,
  city TEXT,
  user_agent TEXT,
  device_type TEXT DEFAULT 'desktop', -- mobile, tablet, desktop
  browser TEXT,
  os TEXT,
  initial_path TEXT DEFAULT '/',
  current_path TEXT DEFAULT '/',
  page_views INTEGER DEFAULT 1,
  visited_pages JSONB DEFAULT '[]'::jsonb,
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  duration_seconds INTEGER DEFAULT 0,
  is_online BOOLEAN DEFAULT true,
  referrer TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT visitor_sessions_session_id_key UNIQUE (session_id)
);

-- Indices for rapid querying and filtering
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_last_active ON public.visitor_sessions (last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_ip ON public.visitor_sessions (ip_address);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_first_seen ON public.visitor_sessions (first_seen_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_sessions_duration ON public.visitor_sessions (duration_seconds DESC);

-- Grants
GRANT SELECT, INSERT, UPDATE ON public.visitor_sessions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.visitor_sessions TO authenticated;
GRANT ALL ON public.visitor_sessions TO service_role;

-- Enable Row Level Security
ALTER TABLE public.visitor_sessions ENABLE ROW LEVEL SECURITY;

-- Public heartbeat upsert policy: allow inserting and updating sessions by session_id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'visitor_sessions' AND policyname = 'public_manage_visitor_sessions'
  ) THEN
    CREATE POLICY public_manage_visitor_sessions ON public.visitor_sessions
      FOR ALL
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;

-- 6. Automated 1-Year Retention Cleanup Function (৩৬৫ দিনের বেশি পুরানো ডেটা স্বয়ংক্রিয়ভাবে মুছে ফেলা)
CREATE OR REPLACE FUNCTION public.cleanup_old_visitor_sessions()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  DELETE FROM public.visitor_sessions
  WHERE last_active_at < now() - INTERVAL '365 days';
END;
$$;

-- 7. Automated Trigger: Purges expired records (>365 days) periodically on writes
CREATE OR REPLACE FUNCTION public.trigger_cleanup_old_visitor_sessions()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  -- Execute cleanup periodically (~5% chance on insert/update) to keep table bounded
  IF random() < 0.05 THEN
    DELETE FROM public.visitor_sessions
    WHERE last_active_at < now() - INTERVAL '365 days';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_cleanup_old_visitor_sessions ON public.visitor_sessions;
CREATE TRIGGER trg_cleanup_old_visitor_sessions
  AFTER INSERT OR UPDATE ON public.visitor_sessions
  FOR EACH STATEMENT
  EXECUTE FUNCTION public.trigger_cleanup_old_visitor_sessions();

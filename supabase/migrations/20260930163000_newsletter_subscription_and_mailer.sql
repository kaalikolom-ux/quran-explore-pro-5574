-- ==============================================================================
-- Migration: Newsletter Subscribers RLS Fix and Notification System
-- ==============================================================================

-- 1. Ensure columns exist on newsletter_subscribers
ALTER TABLE public.newsletter_subscribers ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active';
ALTER TABLE public.newsletter_subscribers ADD COLUMN IF NOT EXISTS unsubscribed_at timestamptz;

-- 2. Ensure table grants exist for anon and authenticated roles
GRANT ALL ON public.newsletter_subscribers TO service_role;
GRANT INSERT, SELECT ON public.newsletter_subscribers TO anon, authenticated;

-- 3. Reset and enable Row-Level Security policies
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone can subscribe" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "anon can insert newsletter_subscribers" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "authenticated can insert newsletter_subscribers" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "anyone insert newsletter_subscribers" ON public.newsletter_subscribers;

-- Public can subscribe freely without errors
CREATE POLICY "anyone can subscribe"
ON public.newsletter_subscribers
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Admins can view and manage subscribers
DROP POLICY IF EXISTS "admins read subscribers" ON public.newsletter_subscribers;
CREATE POLICY "admins read subscribers"
ON public.newsletter_subscribers
FOR SELECT
TO authenticated
USING (
  public.has_role(auth.uid(), 'admin')
  OR (SELECT lower(email) FROM auth.users WHERE id = auth.uid()) = 'notabene.inc@gmail.com'
);

DROP POLICY IF EXISTS "admins delete subscribers" ON public.newsletter_subscribers;
CREATE POLICY "admins delete subscribers"
ON public.newsletter_subscribers
FOR DELETE
TO authenticated
USING (
  public.has_role(auth.uid(), 'admin')
  OR (SELECT lower(email) FROM auth.users WHERE id = auth.uid()) = 'notabene.inc@gmail.com'
);

-- 4. Bulletproof SECURITY DEFINER subscription function (bypasses RLS safely)
CREATE OR REPLACE FUNCTION public.subscribe_newsletter(p_email text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text;
  v_id uuid;
BEGIN
  v_email := lower(trim(p_email));
  
  -- Basic email validation
  IF v_email IS NULL OR v_email = '' OR position('@' in v_email) = 0 OR position('.' in v_email) = 0 THEN
    RETURN jsonb_build_object('success', false, 'error', 'invalid_email');
  END IF;

  INSERT INTO public.newsletter_subscribers (email, status, unsubscribed_at)
  VALUES (v_email, 'active', NULL)
  ON CONFLICT (email) DO UPDATE
  SET status = 'active', unsubscribed_at = NULL
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('success', true, 'email', v_email, 'id', v_id);
EXCEPTION WHEN OTHERS THEN
  RETURN jsonb_build_object('success', false, 'error', SQLERRM);
END;
$$;

GRANT EXECUTE ON FUNCTION public.subscribe_newsletter(text) TO anon, authenticated;

-- 5. Helper function for unsubscribing
CREATE OR REPLACE FUNCTION public.unsubscribe_newsletter(p_email text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text;
BEGIN
  v_email := lower(trim(p_email));
  
  UPDATE public.newsletter_subscribers
  SET status = 'unsubscribed', unsubscribed_at = now()
  WHERE email = v_email;

  RETURN jsonb_build_object('success', true, 'email', v_email);
EXCEPTION WHEN OTHERS THEN
  RETURN jsonb_build_object('success', false, 'error', SQLERRM);
END;
$$;

GRANT EXECUTE ON FUNCTION public.unsubscribe_newsletter(text) TO anon, authenticated;

-- 6. Helper function for admins to get subscriber list
CREATE OR REPLACE FUNCTION public.get_newsletter_subscribers_admin()
RETURNS TABLE (
  id uuid,
  email text,
  status text,
  created_at timestamptz,
  unsubscribed_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'
  ) AND (
    SELECT lower(email) FROM auth.users WHERE id = auth.uid()
  ) != 'notabene.inc@gmail.com' THEN
    RAISE EXCEPTION 'Access denied. Administrator privileges required.';
  END IF;

  RETURN QUERY
  SELECT 
    s.id,
    s.email,
    s.status,
    s.created_at,
    s.unsubscribed_at
  FROM public.newsletter_subscribers s
  ORDER BY s.created_at DESC;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_newsletter_subscribers_admin() TO authenticated;

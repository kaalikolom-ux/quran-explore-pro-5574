-- Migration: Admin Users List & Sign-in Activity Tracking
-- Safe & Resilient (Pure SQL Function, No Ambiguous Variables, No ON CONFLICT)

-- 1. Ensure columns exist on profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_sign_in_at timestamptz;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email_confirmed_at timestamptz;

-- 2. Allow authenticated users to insert/update their own profile
DROP POLICY IF EXISTS "own profile insert" ON public.profiles;
CREATE POLICY "own profile insert" ON public.profiles
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "own profile update" ON public.profiles;
CREATE POLICY "own profile update" ON public.profiles
FOR UPDATE TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- 3. Allow admins to read all profiles
DROP POLICY IF EXISTS "admins read all profiles" ON public.profiles;
CREATE POLICY "admins read all profiles" ON public.profiles 
FOR SELECT TO authenticated 
USING (
  EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role::text = 'admin')
  OR auth.uid() = id
  OR EXISTS (SELECT 1 FROM auth.users o WHERE o.id = auth.uid() AND lower(o.email) = 'notabene.inc@gmail.com')
);

-- 4. Allow admins to read all user_roles so roles can be displayed in the user list
DROP POLICY IF EXISTS "admins read all user_roles" ON public.user_roles;
CREATE POLICY "admins read all user_roles" ON public.user_roles
FOR SELECT TO authenticated
USING (
  EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role::text = 'admin')
  OR auth.uid() = user_id
  OR EXISTS (SELECT 1 FROM auth.users o WHERE o.id = auth.uid() AND lower(o.email) = 'notabene.inc@gmail.com')
);

-- 5. Automatically assign admin role to owner in user_roles
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'
FROM auth.users 
WHERE lower(email) = 'notabene.inc@gmail.com'
  AND NOT EXISTS (
    SELECT 1 FROM public.user_roles ur 
    WHERE ur.user_id = auth.users.id AND ur.role::text = 'admin'
  );

-- 6. Update existing profiles with real-time auth data
UPDATE public.profiles p
SET 
  email = COALESCE(u.email, p.email),
  display_name = COALESCE(p.display_name, (u.raw_user_meta_data->>'display_name'), split_part(u.email, '@', 1)),
  last_sign_in_at = COALESCE(u.last_sign_in_at, p.last_sign_in_at),
  email_confirmed_at = COALESCE(u.email_confirmed_at, p.email_confirmed_at)
FROM auth.users u
WHERE p.id = u.id;

-- 7. Insert all missing accounts from auth.users into profiles
INSERT INTO public.profiles (id, email, display_name, created_at, last_sign_in_at, email_confirmed_at)
SELECT 
  u.id, 
  u.email, 
  COALESCE(u.raw_user_meta_data->>'display_name', split_part(u.email, '@', 1)),
  u.created_at,
  u.last_sign_in_at,
  u.email_confirmed_at
FROM auth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM public.profiles p WHERE p.id = u.id
);

-- 8. Trigger to sync auth.users last_sign_in_at into public.profiles on every sign-in
CREATE OR REPLACE FUNCTION public.handle_user_auth_sync()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth AS $$
BEGIN
  UPDATE public.profiles
  SET 
    last_sign_in_at = COALESCE(NEW.last_sign_in_at, profiles.last_sign_in_at),
    email_confirmed_at = COALESCE(NEW.email_confirmed_at, profiles.email_confirmed_at),
    email = COALESCE(NEW.email, profiles.email)
  WHERE id = NEW.id;

  IF NOT FOUND THEN
    INSERT INTO public.profiles (id, email, display_name, created_at, last_sign_in_at, email_confirmed_at)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
      NEW.created_at,
      NEW.last_sign_in_at,
      NEW.email_confirmed_at
    );
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
AFTER UPDATE ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_user_auth_sync();

-- 9. Pure SQL Function to fetch the full accounts and login activity list directly from auth.users
CREATE OR REPLACE FUNCTION public.get_admin_users_list()
RETURNS TABLE (
  id uuid,
  email text,
  display_name text,
  role text,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  email_confirmed_at timestamptz,
  provider text
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, auth
AS $$
  SELECT 
    u.id,
    u.email::text,
    COALESCE(p.display_name, (u.raw_user_meta_data->>'display_name'), split_part(u.email::text, '@', 1))::text AS display_name,
    COALESCE(r.role::text, CASE WHEN lower(u.email::text) = 'notabene.inc@gmail.com' THEN 'admin' ELSE 'user' END)::text AS role,
    u.created_at,
    u.last_sign_in_at,
    u.email_confirmed_at,
    COALESCE(u.raw_app_meta_data->>'provider', 'email')::text AS provider
  FROM auth.users u
  LEFT JOIN public.profiles p ON p.id = u.id
  LEFT JOIN public.user_roles r ON r.user_id = u.id AND r.role::text = 'admin'
  WHERE (
    EXISTS (
      SELECT 1 FROM public.user_roles ur 
      WHERE ur.user_id = auth.uid() AND ur.role::text = 'admin'
    )
    OR EXISTS (
      SELECT 1 FROM auth.users o 
      WHERE o.id = auth.uid() AND lower(o.email) = 'notabene.inc@gmail.com'
    )
  )
  ORDER BY COALESCE(u.last_sign_in_at, u.created_at) DESC;
$$;

GRANT EXECUTE ON FUNCTION public.get_admin_users_list() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_admin_users_list() TO anon;

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";

// Shared singleton session state for 0ms re-renders across components
let _currentSession: Session | null = null;
let _sessionLoaded = false;
const _listeners = new Set<(s: Session | null) => void>();

if (typeof window !== "undefined") {
  supabase.auth.getSession().then(({ data }) => {
    _currentSession = data.session;
    _sessionLoaded = true;
    _listeners.forEach((fn) => fn(_currentSession));
  });

  supabase.auth.onAuthStateChange((_event, next) => {
    _currentSession = next;
    _sessionLoaded = true;
    _listeners.forEach((fn) => fn(_currentSession));
  });
}

export function setCachedSession(session: Session | null) {
  _currentSession = session;
  _sessionLoaded = true;
  _listeners.forEach((fn) => fn(session));
}

export function useSession() {
  const [session, setSession] = useState<Session | null>(() => _currentSession);
  const [loading, setLoading] = useState<boolean>(() => !_sessionLoaded);

  useEffect(() => {
    const handler = (s: Session | null) => {
      setSession(s);
      setLoading(false);
    };

    if (_sessionLoaded) {
      setSession(_currentSession);
      setLoading(false);
    }

    _listeners.add(handler);
    return () => {
      _listeners.delete(handler);
    };
  }, []);

  return { session, user: session?.user ?? null, loading };
}

export function useIsAdmin() {
  const { user } = useSession();
  const query = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: !!user,
    staleTime: 1000 * 60 * 30, // 30 minutes cache to avoid redundant ~1s DB roundtrips
    gcTime: 1000 * 60 * 60,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user!.id)
        .eq("role", "admin")
        .maybeSingle();
      if (error) throw error;
      return !!data;
    },
  });
  return { isAdmin: query.data === true, loading: query.isLoading };
}

/**
 * অতি দ্রুতগতির (Instant 0ms) লগআউট হেলপার
 * scope: 'local' ব্যবহার করে ব্রাউজারের অথ টোকেন ও ক্যাশ তাৎক্ষণিক মুছে দেয়
 */
export async function signOutFast(queryClient?: any) {
  try {
    await Promise.race([
      supabase.auth.signOut({ scope: "local" }),
      new Promise((resolve) => setTimeout(resolve, 500)),
    ]);
  } catch (err) {
    console.warn("Logout error:", err);
  } finally {
    _currentSession = null;
    _sessionLoaded = true;
    _listeners.forEach((fn) => fn(null));
  }

  if (queryClient) {
    queryClient.removeQueries({ queryKey: ["is-admin"] });
    queryClient.invalidateQueries({ queryKey: ["is-admin"] });
    queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
    queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
  }
}

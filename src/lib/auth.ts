import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";

// Shared singleton session state for 0ms re-renders across components
let _currentSession: Session | null = null;
let _sessionLoaded = false;
const _listeners = new Set<(s: Session | null) => void>();

// Synchronously read existing Supabase session from localStorage on client bootstrap
if (typeof window !== "undefined") {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("sb-") && key.endsWith("-auth-token")) {
        const item = localStorage.getItem(key);
        if (item) {
          const parsed = JSON.parse(item);
          if (parsed?.user) {
            _currentSession = parsed;
            _sessionLoaded = true;
            break;
          }
        }
      }
    }
  } catch {
    // Ignore JSON parse errors
  }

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
    staleTime: 1000 * 60 * 60, // 1 hour in-memory cache
    gcTime: 1000 * 60 * 120,
    initialData: () => {
      if (!user) return false;
      // Owner email is guaranteed super-admin
      if (user.email?.toLowerCase() === "notabene.inc@gmail.com") return true;
      if (typeof window !== "undefined") {
        const cached = localStorage.getItem(`is_admin_${user.id}`);
        if (cached === "true") return true;
        if (cached === "false") return false;
      }
      return undefined;
    },
    queryFn: async () => {
      if (user?.email?.toLowerCase() === "notabene.inc@gmail.com") {
        if (typeof window !== "undefined") {
          localStorage.setItem(`is_admin_${user.id}`, "true");
        }
        return true;
      }
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user!.id)
        .eq("role", "admin")
        .maybeSingle();
      if (error) throw error;
      const isAdmin = !!data;
      if (typeof window !== "undefined" && user) {
        localStorage.setItem(`is_admin_${user.id}`, isAdmin ? "true" : "false");
      }
      return isAdmin;
    },
  });
  return {
    isAdmin: query.data === true,
    loading: query.isLoading && query.data === undefined,
  };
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
    if (typeof window !== "undefined") {
      try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && (k.startsWith("is_admin_") || (k.startsWith("sb-") && k.includes("-auth-token")))) {
            localStorage.removeItem(k);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }
    _currentSession = null;
    _sessionLoaded = true;
    _listeners.forEach((fn) => fn(null));
  }

  if (queryClient) {
    try {
      queryClient.removeQueries({ queryKey: ["is-admin"] });
      queryClient.invalidateQueries({ queryKey: ["is-admin"] });
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
    } catch {
      // Ignore query errors
    }
  }
}

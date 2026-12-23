import { d1QueryOne, setD1Database } from "@/lib/d1";

export const SUPER_ADMIN_EMAILS = [
  "notabene.inc@gmail.com",
  "md.khorshed.alam@gmail.com",
  "www.quraan.bd@gmail.com",
  "admin@quraan.bd",
];
export const SUPER_ADMIN_EMAIL = "notabene.inc@gmail.com";
export function isSuperAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

/** Extract bearer or cookie auth token and ensure D1 binding is initialized on request. */
export function extractAuthTokenFromRequest(request: Request): string {
  const reqAny = request as any;
  const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
  if (cfEnv?.DB) {
    setD1Database(cfEnv.DB);
  }

  const authHeader = request.headers.get("Authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }

  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/quran_anwesha_token=([^;]+)/);
  return (match?.[1] || "").trim();
}

/** Resolve authenticated D1 user_id from session token (or JWT email fallback). */
export async function getSessionUserIdFromRequest(request: Request): Promise<string | null> {
  const token = extractAuthTokenFromRequest(request);
  if (!token) return null;

  try {
    const session = await d1QueryOne<{ user_id: string }>(
      `SELECT user_id FROM sessions WHERE token = ? AND datetime(expires_at) > datetime('now') LIMIT 1`,
      [token]
    );
    if (session?.user_id) return session.user_id;
  } catch {}

  const parts = token.split(".");
  if (parts.length === 3 && parts[1]) {
    try {
      let base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4 !== 0) base64 += "=";
      const payload = JSON.parse(
        decodeURIComponent(
          atob(base64)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        )
      );
      const email = String(payload?.email || "").toLowerCase().trim();
      if (email) {
        const user = await d1QueryOne<{ id: string }>("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
        if (user?.id) return user.id;
      }
    } catch {}
  }

  return null;
}

export async function verifyAdmin(request: Request): Promise<boolean> {
  const user = await getAdminUser(request);
  return !!user;
}

export async function getAdminUser(request: Request): Promise<any | null> {
  const token = extractAuthTokenFromRequest(request);
  if (!token) return null;

  try {
    const session = await d1QueryOne<any>(
      `SELECT u.id, u.email, u.name, u.role
       FROM sessions s
       JOIN users u ON s.user_id = u.id
       WHERE s.token = ? AND datetime(s.expires_at) > datetime('now')
       LIMIT 1`,
      [token]
    );
    if (!session) return null;
    const isAdmin = isSuperAdminEmail(session.email) || session.role === "admin";
    return isAdmin ? session : null;
  } catch {
    return null;
  }
}

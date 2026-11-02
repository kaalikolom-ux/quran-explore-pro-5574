import { d1QueryOne } from "@/lib/d1";

export const SUPER_ADMIN_EMAILS = [
  "notabene.inc@gmail.com",
  "md.khorshed.alam@gmail.com",
];
export const SUPER_ADMIN_EMAIL = "notabene.inc@gmail.com";
export function isSuperAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

export async function verifyAdmin(request: Request): Promise<boolean> {
  const user = await getAdminUser(request);
  return !!user;
}

export async function getAdminUser(request: Request): Promise<any | null> {
  const authHeader = request.headers.get("Authorization") || "";
  let token = "";
  if (authHeader.startsWith("Bearer ")) token = authHeader.substring(7).trim();
  if (!token) {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/quran_anwesha_token=([^;]+)/);
    if (match) token = match[1].trim();
  }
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

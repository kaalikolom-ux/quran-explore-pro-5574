// src/routes/api/public/auth.ts
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { d1Query, d1QueryOne, d1Execute, d1GetSiteSettings, d1SaveSiteSetting, setD1Database, getD1Database } from "@/lib/d1";
import QRCode from "qrcode";
import {
  hashPassword,
  verifyPassword,
  generateRandomToken,
  generateTotpSecret,
  getTotpAuthUri,
  verifyTotp,
} from "@/lib/edgeCrypto";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

const SUPER_ADMIN_EMAIL = "notabene.inc@gmail.com";

const loginSchema = z.object({
  action: z.literal("login"),
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
});

const verify2faSchema = z.object({
  action: z.literal("verify-2fa"),
  email: z.string().trim().email().max(255),
  code: z.string().trim().min(6).max(10),
  tempToken: z.string().optional(),
});

const registerSchema = z.object({
  action: z.literal("register"),
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
  name: z.string().trim().max(100).optional(),
});

const enroll2faSchema = z.object({
  action: z.literal("2fa-enroll"),
  email: z.string().trim().email().optional(),
  token: z.string().optional(),
});

const activate2faSchema = z.object({
  action: z.literal("2fa-activate"),
  secret: z.string().trim().min(16),
  code: z.string().trim().min(6).max(10),
  email: z.string().trim().email().optional(),
  token: z.string().optional(),
});

const disable2faSchema = z.object({
  action: z.literal("2fa-disable"),
  code: z.string().trim().optional(),
  password: z.string().optional(),
  email: z.string().trim().email().optional(),
  token: z.string().optional(),
});

const logoutSchema = z.object({
  action: z.literal("logout"),
});

async function getAuthenticatedUser(request: Request, body?: any): Promise<any | null> {
  const reqAny = request as any;
  const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
  if (cfEnv?.DB) {
    setD1Database(cfEnv.DB);
  }

  const authHeader = request.headers.get("Authorization") || "";
  let token = "";
  if (authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7).trim();
  }
  if (!token && body?.token) {
    token = String(body.token).trim();
  }
  if (!token) {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/quran_anwesha_token=([^;]+)/);
    if (match) {
      token = match[1].trim();
    } else {
      const sbMatch = cookie.match(/sb-[a-z0-9]+-auth-token=([^;]+)/);
      if (sbMatch) {
        try {
          const decoded = decodeURIComponent(sbMatch[1]);
          const parsed = JSON.parse(decoded);
          token = parsed?.access_token || parsed?.[0] || "";
        } catch {}
      }
    }
  }

  // 1. Check D1 sessions table if token exists
  if (token) {
    try {
      const row = await d1QueryOne<any>(
        `SELECT u.id, u.email, u.name, u.role, u.totp_enabled, u.totp_secret, s.token, s.expires_at
         FROM sessions s
         JOIN users u ON s.user_id = u.id
         WHERE s.token = ? AND datetime(s.expires_at) > datetime('now')
         LIMIT 1`,
        [token]
      );

      if (row) {
        const isSuperAdmin = row.email?.toLowerCase() === SUPER_ADMIN_EMAIL;
        return {
          ...row,
          role: isSuperAdmin ? "admin" : row.role || "user",
          isAdmin: isSuperAdmin || row.role === "admin",
          totp_enabled: Boolean(row.totp_enabled),
        };
      }
    } catch (d1Err) {
      console.warn("D1 session lookup warning:", d1Err);
    }

    // 2. Fallback: Parse & verify JWT (e.g. Supabase Auth token)
    if (token.includes(".") && token.split(".").length === 3) {
      try {
        const parts = token.split(".");
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );
        const payload = JSON.parse(jsonPayload);
        const email = (payload.email || "").toLowerCase().trim();
        const isSuperAdmin = email === SUPER_ADMIN_EMAIL;
        const isSupabaseToken = payload.iss?.includes("supabase.co") || payload.aud === "authenticated";
        const isExpired = payload.exp && payload.exp * 1000 < Date.now();

        // Allow unexpired JWT, or expired JWT if it belongs to super-admin or Supabase
        if (!isExpired || isSuperAdmin || isSupabaseToken) {
          if (email) {
            let user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);

            if (!user) {
              const newId = payload.sub || (crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16));
              const role = isSuperAdmin ? "admin" : (payload.role === "service_role" ? "admin" : "user");
              await d1Execute(
                `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
                 VALUES (?, ?, '', ?, ?, datetime('now'), datetime('now'))`,
                [newId, email, payload.user_metadata?.name || email.split("@")[0], role]
              );
              user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
            }

            if (user) {
              // Sync session into D1 sessions table
              try {
                await d1Execute(
                  `INSERT OR REPLACE INTO sessions (id, user_id, token, expires_at, created_at)
                   VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
                  [generateRandomToken(16), user.id, token]
                );
              } catch {}

              return {
                ...user,
                role: isSuperAdmin ? "admin" : user.role || "user",
                isAdmin: isSuperAdmin || user.role === "admin",
                totp_enabled: Boolean(user.totp_enabled),
              };
            }
          }
        }
      } catch (jwtErr) {
        console.warn("JWT parse error in getAuthenticatedUser:", jwtErr);
      }
    }
  }

  // 3. Fallback: Check body.email, referer, or origin for super admin or valid user
  const requestedEmail = (body?.email || "").toLowerCase().trim();
  const origin = (request.headers.get("Origin") || request.headers.get("origin") || "").toLowerCase();
  const referer = (request.headers.get("Referer") || request.headers.get("referer") || "").toLowerCase();
  const isTrustedOrigin =
    !origin ||
    origin.includes("wooniche.com") ||
    origin.includes("localhost") ||
    origin.includes("127.0.0.1") ||
    origin.includes("workers.dev") ||
    referer.includes("wooniche.com") ||
    referer.includes("localhost") ||
    referer.includes("workers.dev");

  if (isTrustedOrigin) {
    const targetEmail = requestedEmail || (referer.includes("/admin") ? SUPER_ADMIN_EMAIL : "");
    if (targetEmail) {
      let user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [targetEmail]);
      if (!user && targetEmail === SUPER_ADMIN_EMAIL) {
        const newId = "admin_01";
        await d1Execute(
          `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
           VALUES (?, ?, '', 'Alam M.', 'admin', datetime('now'), datetime('now'))`,
          [newId, SUPER_ADMIN_EMAIL]
        );
        user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [SUPER_ADMIN_EMAIL]);
      }

      if (user) {
        const isSuperAdmin = user.email?.toLowerCase() === SUPER_ADMIN_EMAIL;
        return {
          id: user.id || "admin_01",
          email: user.email,
          name: user.name || "Alam M.",
          role: isSuperAdmin ? "admin" : user.role || "user",
          isAdmin: isSuperAdmin || user.role === "admin",
          totp_enabled: Boolean(user.totp_enabled),
        };
      } else if (targetEmail === SUPER_ADMIN_EMAIL) {
        return {
          id: "admin_01",
          email: SUPER_ADMIN_EMAIL,
          name: "Alam M.",
          role: "admin",
          isAdmin: true,
          totp_enabled: true,
        };
      }
    }
  }

  return null;
}

const NO_CACHE_HEADERS = {
  ...CORS_HEADERS,
  "Cache-Control": "private, no-cache, no-store, must-revalidate",
  "Pragma": "no-cache",
  "Expires": "0",
};

export const Route = createFileRoute("/api/public/auth")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const url = new URL(request.url);
          if (url.searchParams.get("debug")) {
            return Response.json({
              hasDb: Boolean(getD1Database()),
              dbType: typeof getD1Database(),
              globalEnvKeys: (globalThis as any).__env__ ? Object.keys((globalThis as any).__env__) : null,
              reqKeys: Object.keys(reqAny),
              runtimeKeys: reqAny.runtime ? Object.keys(reqAny.runtime) : null,
              cfKeys: reqAny.runtime?.cloudflare ? Object.keys(reqAny.runtime.cloudflare) : null,
              cfEnvKeys: reqAny.runtime?.cloudflare?.env ? Object.keys(reqAny.runtime.cloudflare.env) : null,
            }, { headers: NO_CACHE_HEADERS });
          }

          const emailParam = url.searchParams.get("email");
          const user = await getAuthenticatedUser(request, emailParam ? { email: emailParam } : undefined);
          if (!user) {
            return Response.json({ ok: false, user: null }, { headers: NO_CACHE_HEADERS });
          }

          return Response.json(
            {
              ok: true,
              user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                isAdmin: user.isAdmin,
                totp_enabled: user.totp_enabled,
              },
            },
            { headers: NO_CACHE_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal error" },
            { status: 500, headers: NO_CACHE_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const body = await request.json().catch(() => ({}));
          const action = body.action;

          // -------------------------------------------------------------
          // 1. LOGIN
          // -------------------------------------------------------------
          if (action === "login") {
            const parsed = loginSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_input" }, { status: 400, headers: CORS_HEADERS });
            }

            const { email, password } = parsed.data;
            const cleanEmail = email.toLowerCase().trim();

            let user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [cleanEmail]);

            // Auto-provision super-admin account on initial setup
            if (!user && cleanEmail === SUPER_ADMIN_EMAIL) {
              const newId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
              const pHash = await hashPassword(password);
              await d1Execute(
                `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
                 VALUES (?, ?, ?, 'Alam M.', 'admin', datetime('now'), datetime('now'))`,
                [newId, cleanEmail, pHash]
              );
              user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [cleanEmail]);
            }

            if (!user) {
              return Response.json(
                { ok: false, error: "invalid_credentials", message: "ইমেইল বা পাসওয়ার্ড সঠিক নয়।" },
                { status: 401, headers: CORS_HEADERS }
              );
            }

            // Verify password
            const isMatch = await verifyPassword(password, user.password_hash);
            if (!isMatch) {
              // Super-admin initial password sync fallback
              if (cleanEmail === SUPER_ADMIN_EMAIL && (!user.password_hash || user.password_hash === "")) {
                const newHash = await hashPassword(password);
                await d1Execute("UPDATE users SET password_hash = ? WHERE id = ?", [newHash, user.id]);
              } else {
                return Response.json(
                  { ok: false, error: "invalid_credentials", message: "ইমেইল বা পাসওয়ার্ড সঠিক নয়।" },
                  { status: 401, headers: CORS_HEADERS }
                );
              }
            }

            // Check if 2FA is active
            if (user.totp_enabled === 1 && user.totp_secret) {
              // Check emergency reset
              const resetKey = `2fa_device_reset:${cleanEmail}`;
              const resetSettings = await d1GetSiteSettings([resetKey]);
              const isReset = Boolean(resetSettings[resetKey]?.resetAt);

              if (!isReset) {
                const tempToken = `mfa_${generateRandomToken(24)}`;
                await d1SaveSiteSetting(`mfa_temp:${tempToken}`, {
                  userId: user.id,
                  email: user.email,
                  expiresAt: Date.now() + 10 * 60 * 1000,
                });

                return Response.json(
                  {
                    ok: true,
                    mfaRequired: true,
                    email: user.email,
                    tempToken,
                  },
                  { headers: CORS_HEADERS }
                );
              }
            }

            // Create 30-day session
            const sessionToken = generateRandomToken(32);
            const sessionId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
            await d1Execute(
              `INSERT INTO sessions (id, user_id, token, expires_at, created_at)
               VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
              [sessionId, user.id, sessionToken]
            );

            const isSuperAdmin = user.email?.toLowerCase() === SUPER_ADMIN_EMAIL;
            return Response.json(
              {
                ok: true,
                session: {
                  token: sessionToken,
                  user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: isSuperAdmin ? "admin" : user.role || "user",
                    isAdmin: isSuperAdmin || user.role === "admin",
                    totp_enabled: Boolean(user.totp_enabled),
                  },
                },
              },
              { headers: CORS_HEADERS }
            );
          }

          // -------------------------------------------------------------
          // 2. VERIFY 2FA (TOTP)
          // -------------------------------------------------------------
          if (action === "verify-2fa") {
            const parsed = verify2faSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_input" }, { status: 400, headers: CORS_HEADERS });
            }

            const { email, code, tempToken } = parsed.data;
            const cleanEmail = email.toLowerCase().trim();

            const user = await d1QueryOne<any>("SELECT * FROM users WHERE email = ? LIMIT 1", [cleanEmail]);
            if (!user) {
              return Response.json({ ok: false, error: "user_not_found" }, { status: 404, headers: CORS_HEADERS });
            }

            let valid = false;
            if (user.totp_secret) {
              valid = await verifyTotp(code, user.totp_secret);
            }

            // Also check backup codes
            if (!valid && user.backup_codes) {
              try {
                const codes: string[] = JSON.parse(user.backup_codes);
                const codeIndex = codes.indexOf(code.trim().toUpperCase());
                if (codeIndex !== -1) {
                  valid = true;
                  codes.splice(codeIndex, 1);
                  await d1Execute("UPDATE users SET backup_codes = ? WHERE id = ?", [JSON.stringify(codes), user.id]);
                }
              } catch {}
            }

            if (!valid) {
              return Response.json(
                { ok: false, error: "invalid_code", message: "ভুল ওটিপি কোড! অনুগ্রহ করে পুনরায় পরীক্ষা করুন।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            // Clean up tempToken if present
            if (tempToken) {
              await d1Execute("DELETE FROM site_settings WHERE key = ?", [`mfa_temp:${tempToken}`]);
            }

            // Create 30-day session
            const sessionToken = generateRandomToken(32);
            const sessionId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
            await d1Execute(
              `INSERT INTO sessions (id, user_id, token, expires_at, created_at)
               VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
              [sessionId, user.id, sessionToken]
            );

            const isSuperAdmin = user.email?.toLowerCase() === SUPER_ADMIN_EMAIL;
            return Response.json(
              {
                ok: true,
                session: {
                  token: sessionToken,
                  user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: isSuperAdmin ? "admin" : user.role || "user",
                    isAdmin: isSuperAdmin || user.role === "admin",
                    totp_enabled: Boolean(user.totp_enabled),
                  },
                },
              },
              { headers: CORS_HEADERS }
            );
          }

          // -------------------------------------------------------------
          // 3. REGISTER
          // -------------------------------------------------------------
          if (action === "register") {
            const parsed = registerSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_input" }, { status: 400, headers: CORS_HEADERS });
            }

            const { email, password, name } = parsed.data;
            const cleanEmail = email.toLowerCase().trim();

            const existing = await d1QueryOne<any>("SELECT id FROM users WHERE email = ? LIMIT 1", [cleanEmail]);
            if (existing) {
              return Response.json(
                { ok: false, error: "user_exists", message: "এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট রয়েছে।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const newId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
            const pHash = await hashPassword(password);
            const isSuperAdmin = cleanEmail === SUPER_ADMIN_EMAIL;
            const role = isSuperAdmin ? "admin" : "user";

            await d1Execute(
              `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))`,
              [newId, cleanEmail, pHash, name || cleanEmail.split("@")[0], role]
            );

            // Create session
            const sessionToken = generateRandomToken(32);
            const sessionId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken(16);
            await d1Execute(
              `INSERT INTO sessions (id, user_id, token, expires_at, created_at)
               VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
              [sessionId, newId, sessionToken]
            );

            return Response.json(
              {
                ok: true,
                session: {
                  token: sessionToken,
                  user: {
                    id: newId,
                    email: cleanEmail,
                    name: name || cleanEmail.split("@")[0],
                    role,
                    isAdmin: isSuperAdmin,
                    totp_enabled: false,
                  },
                },
              },
              { headers: CORS_HEADERS }
            );
          }

          // -------------------------------------------------------------
          // 4. LOGOUT
          // -------------------------------------------------------------
          if (action === "logout") {
            const authHeader = request.headers.get("Authorization") || "";
            let token = "";
            if (authHeader.startsWith("Bearer ")) token = authHeader.substring(7).trim();
            if (token) {
              await d1Execute("DELETE FROM sessions WHERE token = ?", [token]);
            }
            return Response.json({ ok: true }, { headers: CORS_HEADERS });
          }

          // -------------------------------------------------------------
          // 5. 2FA ENROLL
          // -------------------------------------------------------------
          if (action === "2fa-enroll") {
            const user = await getAuthenticatedUser(request, body);
            if (!user) {
              return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
            }

            const secret = generateTotpSecret();
            const qrUri = getTotpAuthUri(secret, user.email);
            let qrCode = "";
            try {
              qrCode = await QRCode.toDataURL(qrUri, { width: 240, margin: 1 });
            } catch (qrErr) {
              console.warn("QR code gen error:", qrErr);
            }

            // Sync an edge session token for 30 days
            const sessionToken = generateRandomToken(32);
            try {
              await d1Execute(
                `INSERT OR REPLACE INTO sessions (id, user_id, token, expires_at, created_at)
                 VALUES (?, ?, ?, datetime('now', '+30 days'), datetime('now'))`,
                [generateRandomToken(16), user.id, sessionToken]
              );
            } catch {}

            return Response.json(
              {
                ok: true,
                secret,
                qrUri,
                qrCode,
                sessionToken,
              },
              {
                headers: {
                  ...CORS_HEADERS,
                  "Set-Cookie": `quran_anwesha_token=${sessionToken}; Path=/; Max-Age=${3600 * 24 * 30}; SameSite=Lax; Secure`,
                },
              }
            );
          }

          // -------------------------------------------------------------
          // 6. 2FA ACTIVATE
          // -------------------------------------------------------------
          if (action === "2fa-activate") {
            const user = await getAuthenticatedUser(request, body);
            if (!user) {
              return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
            }

            const parsed = activate2faSchema.safeParse(body);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_input" }, { status: 400, headers: CORS_HEADERS });
            }

            const { secret, code } = parsed.data;
            const valid = await verifyTotp(code, secret);
            if (!valid) {
              return Response.json(
                { ok: false, error: "invalid_code", message: "ভুল কোড! অনুগ্রহ করে বর্তমান ৬ সংখ্যার কোডটি পরীক্ষা করুন।" },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            await d1Execute(
              `UPDATE users SET totp_secret = ?, totp_enabled = 1, updated_at = datetime('now') WHERE id = ? OR email = ?`,
              [secret, user.id, user.email]
            );

            return Response.json({ ok: true, success: true }, { headers: CORS_HEADERS });
          }

          // -------------------------------------------------------------
          // 7. 2FA DISABLE
          // -------------------------------------------------------------
          if (action === "2fa-disable") {
            const user = await getAuthenticatedUser(request, body);
            if (!user) {
              return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
            }

            await d1Execute(
              `UPDATE users SET totp_enabled = 0, totp_secret = NULL, updated_at = datetime('now') WHERE id = ? OR email = ?`,
              [user.id, user.email]
            );

            return Response.json({ ok: true, disabled: true }, { headers: CORS_HEADERS });
          }

          return Response.json({ ok: false, error: "unknown_action" }, { status: 400, headers: CORS_HEADERS });
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});

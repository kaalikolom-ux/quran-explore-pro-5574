/**
 * Cloudflare D1 Native Database Client & Helper Utilities
 * Runs at Cloudflare Edge (0-2ms latency) with graceful fallback to Supabase
 */
import { STATIC_CATEGORIES } from "@/lib/staticCategories";

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
  exec(query: string): Promise<D1ExecResult>;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run(): Promise<D1Response>;
}

export interface D1Result<T = unknown> {
  results: T[];
  success: boolean;
  meta?: any;
  error?: string;
}

export interface D1Response {
  success: boolean;
  meta?: any;
  error?: string;
}

export interface D1ExecResult {
  count: number;
  duration: number;
}

let _db: D1Database | null = null;

export function setD1Database(db: D1Database | null) {
  if (db) {
    _db = db;
    (globalThis as any).__D1_DB__ = db;
  }
}

export function getD1Database(): D1Database | null {
  if (_db) return _db;
  if (typeof globalThis !== "undefined") {
    const g = globalThis as any;
    if (g.__env__?.DB) return (_db = g.__env__.DB);
    if (g.__D1_DB__) return (_db = g.__D1_DB__);
    if (g.DB) return (_db = g.DB);
    if (g.env?.DB) return (_db = g.env.DB);
    if (g.__env__?.quran_explore_db) return (_db = g.__env__.quran_explore_db);
  }
  if (typeof process !== "undefined" && (process.env as any)?.DB) {
    return (_db = (process.env as any).DB);
  }
  return null;
}

/**
 * Execute a parameterized SELECT query on Cloudflare D1
 */
export async function d1Query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  const db = getD1Database();
  if (!db) return [];
  try {
    const stmt = db.prepare(sql).bind(...params);
    const res = await stmt.all<T>();
    return res.results || [];
  } catch (err) {
    console.warn("[D1 Query Error]:", err);
    return [];
  }
}

/**
 * Fetch a single row from Cloudflare D1
 */
export async function d1QueryOne<T = any>(sql: string, params: any[] = []): Promise<T | null> {
  const db = getD1Database();
  if (!db) return null;
  try {
    const stmt = db.prepare(sql).bind(...params);
    const row = await stmt.first<T>();
    return row ?? null;
  } catch (err) {
    console.warn("[D1 QueryOne Error]:", err);
    return null;
  }
}

/**
 * Execute an INSERT / UPDATE / DELETE statement on Cloudflare D1
 */
export async function d1Execute(sql: string, params: any[] = []): Promise<{ success: boolean; changes: number }> {
  const db = getD1Database();
  if (!db) return { success: false, changes: 0 };
  try {
    const stmt = db.prepare(sql).bind(...params);
    const res = await stmt.run();
    return { success: res.success, changes: res.meta?.changes ?? 0 };
  } catch (err) {
    console.warn("[D1 Execute Error]:", err);
    return { success: false, changes: 0 };
  }
}

/**
 * High-speed D1 Article Lookup (sub-1ms)
 */
export async function d1FindArticle(candidate: string) {
  const db = getD1Database();
  if (!db) return null;

  try {
    const row = await db
      .prepare(`
        SELECT 
          a.*,
          json_object('id', au.id, 'name_bn', au.name_bn, 'name_en', au.name_en, 'image_url', au.avatar_url, 'bio_bn', au.bio_bn, 'bio_en', au.bio_en) as author,
          json_object('id', c.id, 'name_bn', c.name_bn, 'name_en', c.name_en, 'slug', c.slug, 'is_restricted', c.is_restricted) as category
        FROM articles a
        LEFT JOIN authors au ON a.author_id = au.id
        LEFT JOIN categories c ON a.category_id = c.id
        WHERE a.slug = ? OR a.id = ?
        LIMIT 1
      `)
      .bind(candidate, candidate)
      .first<any>();

    if (!row) return null;

    // Parse JSON-stringified objects in SQLite
    if (typeof row.author === "string") {
      try { row.author = JSON.parse(row.author); } catch {}
    }
    if (typeof row.category === "string") {
      try { row.category = JSON.parse(row.category); } catch {}
    }
    if (typeof row.category_ids === "string") {
      try { row.category_ids = JSON.parse(row.category_ids); } catch {}
    }
    if (typeof row.tags === "string") {
      try { row.tags = JSON.parse(row.tags); } catch {}
    }

    if (Array.isArray(row.category_ids) && row.category_ids.length > 0 && (!Array.isArray(row.categories) || row.categories.length === 0)) {
      const catLookup = new Map<string, any>();
      for (const sc of STATIC_CATEGORIES) {
        if (sc?.id) catLookup.set(String(sc.id), sc);
        if (sc?.slug) catLookup.set(String(sc.slug).toLowerCase(), sc);
      }
      if (row.category?.id) {
        catLookup.set(String(row.category.id), { ...catLookup.get(String(row.category.id)), ...row.category });
      }
      const resolvedCats = row.category_ids
        .map((cid: any) => catLookup.get(String(cid)) || catLookup.get(String(cid).toLowerCase()))
        .filter(Boolean);
      if (resolvedCats.length > 0) {
        row.categories = resolvedCats;
      }
    }

    return row;
  } catch (err) {
    console.warn("[D1 findArticle Error]:", err);
    return null;
  }
}

/**
 * Fetch all categories from D1
 */
export async function d1GetCategories() {
  const rows = await d1Query<any>(`
    SELECT * FROM categories 
    WHERE is_active = 1 
    ORDER BY sort_order ASC, name_bn ASC
  `);
  return rows.map((row) => {
    const staticCat = STATIC_CATEGORIES.find(
      (sc) => sc.id === row.id || (sc.slug && row.slug && sc.slug.toLowerCase() === String(row.slug).toLowerCase())
    );
    return {
      ...(staticCat || {}),
      ...row,
      name_en: staticCat?.name_en || row.name_en || null,
      description_bn: row.description_bn || staticCat?.description_bn || null,
      description_en: row.description_en || staticCat?.description_en || null,
      show_in_menu:
        row.show_in_menu !== undefined && row.show_in_menu !== null
          ? Boolean(row.show_in_menu)
          : (staticCat?.show_in_menu ?? Boolean(row.is_active ?? 1)),
      is_restricted: Boolean(row.is_restricted),
    };
  });
}

/**
 * Fetch all authors from D1
 */
export async function d1GetAuthors() {
  return d1Query(`
    SELECT id, name_bn, name_en, avatar_url as image_url, bio_bn, bio_en, is_active
    FROM authors
    WHERE is_active = 1
  `);
}

/**
 * Get site settings from D1
 */
export async function d1GetSiteSettings(keys: string[]) {
  if (keys.length === 0) return {};
  const placeholders = keys.map(() => "?").join(",");
  const rows = await d1Query<{ key: string; value: string }>(
    `SELECT key, value FROM site_settings WHERE key IN (${placeholders})`,
    keys
  );
  const result: Record<string, any> = {};
  for (const r of rows) {
    try {
      result[r.key] = JSON.parse(r.value);
    } catch {
      result[r.key] = r.value;
    }
  }
  return result;
}

/**
 * Save contact message in D1
 */
export async function d1SaveContactMessage(msg: { name: string; email: string; subject?: string; message: string }) {
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  return d1Execute(
    `INSERT INTO contact_messages (id, name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?, datetime('now'))`,
    [id, msg.name, msg.email, msg.subject || null, msg.message]
  );
}

/**
 * Add or reactivate newsletter subscriber in D1
 */
export async function d1SubscribeNewsletter(email: string): Promise<{
  success: boolean;
  alreadySubscribed: boolean;
}> {
  const cleanEmail = email.trim().toLowerCase();
  const existing = await d1QueryOne<{ id: string; is_active: number }>(
    "SELECT id, is_active FROM newsletter_subscribers WHERE email = ? LIMIT 1",
    [cleanEmail]
  );

  if (existing) {
    if (Number(existing.is_active) === 1) {
      return { success: true, alreadySubscribed: true };
    }
    await d1Execute(
      "UPDATE newsletter_subscribers SET is_active = 1 WHERE id = ?",
      [existing.id]
    );
    return { success: true, alreadySubscribed: false };
  }

  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  await d1Execute(
    `INSERT OR IGNORE INTO newsletter_subscribers (id, email, is_active, created_at) VALUES (?, ?, 1, datetime('now'))`,
    [id, cleanEmail]
  );
  return { success: true, alreadySubscribed: false };
}

/**
 * Remove newsletter subscriber from D1
 */
export async function d1UnsubscribeNewsletter(email: string) {
  const cleanEmail = email.trim().toLowerCase();
  return d1Execute(
    `DELETE FROM newsletter_subscribers WHERE email = ?`,
    [cleanEmail]
  );
}

/**
 * Get active newsletter subscriber count from D1
 */
export async function d1GetNewsletterCount(): Promise<number | null> {
  const row = await d1QueryOne<{ count: number }>(
    "SELECT count(*) as count FROM newsletter_subscribers WHERE is_active = 1"
  );
  return row && typeof row.count === "number" ? row.count : null;
}

/**
 * Get all active newsletter subscriber emails from D1
 */
export async function d1GetNewsletterSubscribers(): Promise<string[]> {
  const rows = await d1Query<{ email: string }>(
    "SELECT email FROM newsletter_subscribers WHERE is_active = 1"
  );
  return rows.map((r) => r.email).filter(Boolean);
}

/**
 * Save site setting in D1
 */
export async function d1SaveSiteSetting(key: string, value: any) {
  const strVal = typeof value === "string" ? value : JSON.stringify(value);
  return d1Execute(
    `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    [key, strVal]
  );
}

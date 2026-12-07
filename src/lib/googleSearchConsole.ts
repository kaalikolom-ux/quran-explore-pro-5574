export type GscTimeRange = "24h" | "7d" | "28d" | "3m" | "12m";

export interface GscServiceAccountCredentials {
  type?: string | undefined;
  project_id?: string | undefined;
  private_key_id?: string | undefined;
  private_key: string;
  client_email: string;
  client_id?: string | undefined;
  token_uri?: string | undefined;
}

export interface GscMetricSummary {
  totalClicks: number;
  totalImpressions: number;
  avgCtr: number;
  avgPosition: number;
  lastUpdated: string;
}

export interface GscTimePoint {
  timeLabel: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscQueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscPageRow {
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscCountryRow {
  code: string;
  country: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscDeviceRow {
  device: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscSiteEntry {
  siteUrl: string;
  permissionLevel: string;
}

export interface GscPerformancePayload {
  connected: boolean;
  source: "gsc-api" | "unconfigured";
  siteUrl: string;
  clientEmail?: string | undefined;
  availableSites?: GscSiteEntry[] | undefined;
  range: GscTimeRange;
  granularity: "hourly" | "daily";
  metrics: GscMetricSummary;
  chartData: GscTimePoint[];
  queries: GscQueryRow[];
  pages: GscPageRow[];
  countries: GscCountryRow[];
  devices: GscDeviceRow[];
  syncedAt: string;
  warning?: string | undefined;
}

interface GoogleRawRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

const TOKEN_CACHE = new Map<string, { token: string; expiresAt: number }>();
const GSC_RESPONSE_CACHE = new Map<string, { payload: GscPerformancePayload; expiresAt: number }>();
const GSC_CACHE_TTL_MS = 5 * 60 * 1000;

const COUNTRY_ALPHA3_MAP: Record<string, string> = {
  bgd: "Bangladesh (বাংলাদেশ)",
  usa: "United States (যুক্তরাষ্ট্র)",
  ind: "India (ভারত)",
  gbr: "United Kingdom (যুক্তরাজ্য)",
  sau: "Saudi Arabia (সৌদি আরব)",
  are: "UAE (সংযুক্ত আরব আমিরাত)",
  mys: "Malaysia (মালয়েশিয়া)",
  can: "Canada (কানাডা)",
  aus: "Australia (অস্ট্রেলিয়া)",
  deu: "Germany (জার্মানি)",
  pak: "Pakistan (পাকিস্তান)",
  sgp: "Singapore (সিঙ্গাপুর)",
  qat: "Qatar (কাতার)",
  kwt: "Kuwait (কুয়েত)",
  omn: "Oman (ওমান)",
  ita: "Italy (ইতালি)",
  fra: "France (ফ্রান্স)",
  idn: "Indonesia (ইন্দোনেশিয়া)",
  tur: "Turkey (তুরস্ক)",
};

const DEVICE_LABEL_MAP: Record<string, string> = {
  MOBILE: "Mobile (মোবাইল)",
  DESKTOP: "Desktop (কম্পিউটার)",
  TABLET: "Tablet (ট্যাবলেট)",
};

function base64UrlEncode(input: string | Uint8Array | ArrayBuffer): string {
  const bytes =
    typeof input === "string"
      ? new TextEncoder().encode(input)
      : input instanceof ArrayBuffer
        ? new Uint8Array(input)
        : input;
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function pemToArrayBuffer(pem: string): ArrayBuffer {
  const normalized = pem.replace(/\\n/g, "\n").trim();
  const base64Body = normalized
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  if (!base64Body) {
    throw new Error("Service Account private_key খালি বা অবৈধ (PKCS#8 PEM প্রয়োজন)");
  }
  const binary = atob(base64Body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function parseServiceAccountJson(raw: unknown): GscServiceAccountCredentials {
  let obj: any = raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) {
      throw new Error("Service Account JSON খালি রাখা যাবে না");
    }
    try {
      obj = JSON.parse(trimmed);
    } catch {
      throw new Error("সঠিক JSON ফরম্যাট নয় — Google Cloud থেকে ডাউনলোড করা JSON দিন");
    }
  }
  if (!obj || typeof obj !== "object") {
    throw new Error("Service Account JSON অবৈধ");
  }
  const clientEmail = String(obj.client_email || "").trim();
  const privateKey = String(obj.private_key || "").trim();
  if (!clientEmail || !clientEmail.includes("@")) {
    throw new Error("JSON-এর মধ্যে বৈধ client_email পাওয়া যায়নি");
  }
  if (!privateKey || !privateKey.includes("PRIVATE KEY")) {
    throw new Error("JSON-এর মধ্যে বৈধ RSA private_key পাওয়া যায়নি");
  }
  return {
    type: obj.type ? String(obj.type) : "service_account",
    project_id: obj.project_id ? String(obj.project_id) : undefined,
    private_key_id: obj.private_key_id ? String(obj.private_key_id) : undefined,
    private_key: privateKey.replace(/\\n/g, "\n"),
    client_email: clientEmail,
    client_id: obj.client_id ? String(obj.client_id) : undefined,
    token_uri: obj.token_uri ? String(obj.token_uri) : "https://oauth2.googleapis.com/token",
  };
}

export async function getGoogleAccessToken(
  creds: GscServiceAccountCredentials
): Promise<string> {
  const cached = TOKEN_CACHE.get(creds.client_email);
  if (cached && cached.expiresAt > Date.now() + 300_000) {
    return cached.token;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const tokenUri = creds.token_uri || "https://oauth2.googleapis.com/token";
  const headerB64 = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimB64 = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: tokenUri,
      exp: nowSec + 3600,
      iat: nowSec,
    })
  );
  const signingInput = `${headerB64}.${claimB64}`;

  const keyBuffer = pemToArrayBuffer(creds.private_key);
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    keyBuffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(signingInput)
  );
  const assertion = `${signingInput}.${base64UrlEncode(signature)}`;

  const res = await fetch(tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }).toString(),
  });

  const data = (await res.json().catch(() => ({}))) as any;
  if (!res.ok || !data?.access_token) {
    throw new Error(
      data?.error_description || data?.error || `Google OAuth ব্যর্থ (HTTP ${res.status})`
    );
  }

  const ttlMs = Math.max(60, Number(data.expires_in) || 3600) * 1000;
  TOKEN_CACHE.set(creds.client_email, {
    token: data.access_token,
    expiresAt: Date.now() + ttlMs,
  });

  return data.access_token;
}

export async function listGscProperties(accessToken: string): Promise<GscSiteEntry[]> {
  const res = await fetch("https://www.googleapis.com/webmasters/v3/sites", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = (await res.json().catch(() => ({}))) as any;
  if (!res.ok) {
    throw new Error(data?.error?.message || `GSC sites.list ব্যর্থ (HTTP ${res.status})`);
  }
  const entries = Array.isArray(data?.siteEntry) ? data.siteEntry : [];
  return entries.map((e: any) => ({
    siteUrl: String(e.siteUrl || ""),
    permissionLevel: String(e.permissionLevel || "siteRestrictedUser"),
  }));
}

async function querySearchAnalytics(
  accessToken: string,
  siteUrl: string,
  body: Record<string, unknown>
): Promise<{ rows: GoogleRawRow[]; responseAggregationType?: string | undefined; metadata?: any }> {
  const encodedSite = encodeURIComponent(siteUrl);
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );
  const data = (await res.json().catch(() => ({}))) as any;
  if (!res.ok) {
    const msg = data?.error?.message || `Google Search Console API ত্রুটি (HTTP ${res.status})`;
    throw new Error(msg);
  }
  return {
    rows: Array.isArray(data?.rows) ? data.rows : [],
    responseAggregationType: data?.responseAggregationType,
    metadata: data?.metadata,
  };
}

function formatDateInTimeZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "01";
  const d = parts.find((p) => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

function formatHourlyLabelDhaka(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) return isoTimestamp;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    hour12: true,
  }).format(d);
}

function formatDailyLabel(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function formatRelativeAgoBn(msAgo: number): string {
  if (msAgo <= 60_000) return "এইমাত্র সিঙ্কড (Just now)";
  const mins = Math.round(msAgo / 60_000);
  if (mins < 60) return `প্রায় ${mins} মিনিট আগে গুগল ডাটা`;
  const hrs = Math.round((msAgo / 3_600_000) * 10) / 10;
  return `সর্বশেষ গুগল ডাটা: ${hrs} ঘণ্টা আগে`;
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function aggregateSummary(rows: GoogleRawRow[], lastUpdated: string): GscMetricSummary {
  let totalClicks = 0;
  let totalImpressions = 0;
  let weightedPosSum = 0;

  for (const r of rows) {
    const clicks = Number(r.clicks) || 0;
    const imp = Number(r.impressions) || 0;
    const pos = Number(r.position) || 0;
    totalClicks += clicks;
    totalImpressions += imp;
    weightedPosSum += pos * imp;
  }

  const avgCtr = totalImpressions > 0 ? round1((totalClicks / totalImpressions) * 100) : 0;
  const avgPosition = totalImpressions > 0 ? round1(weightedPosSum / totalImpressions) : 0;

  return {
    totalClicks,
    totalImpressions,
    avgCtr,
    avgPosition,
    lastUpdated,
  };
}

export function clearGscCache() {
  GSC_RESPONSE_CACHE.clear();
  TOKEN_CACHE.clear();
}

export async function fetchGscPerformance(options: {
  credentials: GscServiceAccountCredentials;
  siteUrl: string;
  range: GscTimeRange;
  forceRefresh?: boolean | undefined;
}): Promise<GscPerformancePayload> {
  const { credentials, siteUrl, range, forceRefresh } = options;
  const cacheKey = `${siteUrl}::${range}`;

  if (!forceRefresh) {
    const cached = GSC_RESPONSE_CACHE.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.payload;
    }
  }

  const accessToken = await getGoogleAccessToken(credentials);
  const now = new Date();
  const pacificToday = formatDateInTimeZone(now, "America/Los_Angeles");

  let startDate: string;
  const endDate = pacificToday;
  const is24h = range === "24h";

  if (is24h) {
    startDate = formatDateInTimeZone(new Date(now.getTime() - 2 * 86_400_000), "America/Los_Angeles");
  } else if (range === "7d") {
    startDate = formatDateInTimeZone(new Date(now.getTime() - 7 * 86_400_000), "America/Los_Angeles");
  } else if (range === "28d") {
    startDate = formatDateInTimeZone(new Date(now.getTime() - 28 * 86_400_000), "America/Los_Angeles");
  } else if (range === "3m") {
    startDate = formatDateInTimeZone(new Date(now.getTime() - 90 * 86_400_000), "America/Los_Angeles");
  } else {
    startDate = formatDateInTimeZone(new Date(now.getTime() - 365 * 86_400_000), "America/Los_Angeles");
  }

  const timeBody = is24h
    ? { startDate, endDate, dimensions: ["HOUR"], dataState: "HOURLY_ALL" }
    : { startDate, endDate, dimensions: ["date"], dataState: "all" };

  const breakdownStart = is24h
    ? formatDateInTimeZone(new Date(now.getTime() - 86_400_000), "America/Los_Angeles")
    : startDate;

  const [timeRes, queriesRes, pagesRes, countriesRes, devicesRes] = await Promise.all([
    querySearchAnalytics(accessToken, siteUrl, timeBody),
    querySearchAnalytics(accessToken, siteUrl, {
      startDate: breakdownStart,
      endDate,
      dimensions: ["query"],
      rowLimit: 25,
      dataState: "all",
    }),
    querySearchAnalytics(accessToken, siteUrl, {
      startDate: breakdownStart,
      endDate,
      dimensions: ["page"],
      rowLimit: 25,
      dataState: "all",
    }),
    querySearchAnalytics(accessToken, siteUrl, {
      startDate: breakdownStart,
      endDate,
      dimensions: ["country"],
      rowLimit: 15,
      dataState: "all",
    }),
    querySearchAnalytics(accessToken, siteUrl, {
      startDate: breakdownStart,
      endDate,
      dimensions: ["device"],
      rowLimit: 10,
      dataState: "all",
    }),
  ]);

  let filteredTimeRows = timeRes.rows;
  let lastUpdatedLabel = "লাইভ GSC API সিঙ্কড";

  if (is24h) {
    const cutoffMs = now.getTime() - 24 * 3_600_000;
    filteredTimeRows = timeRes.rows
      .filter((r) => {
        const ts = r.keys?.[0] ? new Date(r.keys[0]).getTime() : NaN;
        return Number.isFinite(ts) && ts >= cutoffMs && ts <= now.getTime();
      })
      .sort((a, b) => new Date(a.keys?.[0] || 0).getTime() - new Date(b.keys?.[0] || 0).getTime());

    const lastCompleteRow =
      [...filteredTimeRows].reverse().find((r) => (r.impressions || 0) > 0 || (r.clicks || 0) > 0) ||
      filteredTimeRows[filteredTimeRows.length - 1];
    if (lastCompleteRow?.keys?.[0]) {
      const ago = Math.max(0, now.getTime() - new Date(lastCompleteRow.keys[0]).getTime());
      lastUpdatedLabel = formatRelativeAgoBn(ago);
    }
  } else {
    filteredTimeRows = [...timeRes.rows].sort((a, b) =>
      String(a.keys?.[0] || "").localeCompare(String(b.keys?.[0] || ""))
    );
    const lastDay = filteredTimeRows[filteredTimeRows.length - 1]?.keys?.[0];
    if (lastDay) {
      lastUpdatedLabel = `সর্বশেষ তারিখ: ${lastDay} (সহ সাম্প্রতিক ডেটা)`;
    }
  }

  const chartData: GscTimePoint[] = filteredTimeRows.map((r) => {
    const key = String(r.keys?.[0] || "");
    const clicks = Number(r.clicks) || 0;
    const impressions = Number(r.impressions) || 0;
    return {
      timeLabel: is24h ? formatHourlyLabelDhaka(key) : formatDailyLabel(key),
      clicks,
      impressions,
      ctr: round1((Number(r.ctr) || 0) * 100),
      position: round1(Number(r.position) || 0),
    };
  });

  const metrics = aggregateSummary(filteredTimeRows, lastUpdatedLabel);

  const queries: GscQueryRow[] = queriesRes.rows.map((r) => ({
    query: String(r.keys?.[0] || ""),
    clicks: Number(r.clicks) || 0,
    impressions: Number(r.impressions) || 0,
    ctr: round1((Number(r.ctr) || 0) * 100),
    position: round1(Number(r.position) || 0),
  }));

  const pages: GscPageRow[] = pagesRes.rows.map((r) => ({
    page: String(r.keys?.[0] || ""),
    clicks: Number(r.clicks) || 0,
    impressions: Number(r.impressions) || 0,
    ctr: round1((Number(r.ctr) || 0) * 100),
    position: round1(Number(r.position) || 0),
  }));

  const countries: GscCountryRow[] = countriesRes.rows.map((r) => {
    const code = String(r.keys?.[0] || "").toLowerCase();
    return {
      code,
      country: COUNTRY_ALPHA3_MAP[code] || code.toUpperCase(),
      clicks: Number(r.clicks) || 0,
      impressions: Number(r.impressions) || 0,
      ctr: round1((Number(r.ctr) || 0) * 100),
      position: round1(Number(r.position) || 0),
    };
  });

  const devices: GscDeviceRow[] = devicesRes.rows.map((r) => {
    const rawDev = String(r.keys?.[0] || "DESKTOP").toUpperCase();
    return {
      device: DEVICE_LABEL_MAP[rawDev] || rawDev,
      clicks: Number(r.clicks) || 0,
      impressions: Number(r.impressions) || 0,
      ctr: round1((Number(r.ctr) || 0) * 100),
      position: round1(Number(r.position) || 0),
    };
  });

  const payload: GscPerformancePayload = {
    connected: true,
    source: "gsc-api",
    siteUrl,
    clientEmail: credentials.client_email,
    range,
    granularity: is24h ? "hourly" : "daily",
    metrics,
    chartData,
    queries,
    pages,
    countries,
    devices,
    syncedAt: now.toISOString(),
  };

  GSC_RESPONSE_CACHE.set(cacheKey, {
    payload,
    expiresAt: Date.now() + GSC_CACHE_TTL_MS,
  });

  return payload;
}

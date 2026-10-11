// src/routes/api/public/transcribe-video.ts
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { exec } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const execAsync = promisify(exec);

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface TranscriptSegment {
  start: number;
  end: number;
  duration: number;
  timestamp: string;
  text: string;
}

function formatTimestamp(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function extractYouTubeId(url: string): string {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  if (match) return match[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) return url.trim();
  return "";
}

interface EdgeCaptionResult {
  segments: TranscriptSegment[];
  title?: string;
  duration?: number;
  thumbnail?: string;
  languageCode?: string;
  availableLanguages?: Array<{ code: string; name: string }>;
}

function parseTimedTextXml(xml: string): TranscriptSegment[] {
  const cues: TranscriptSegment[] = [];

  // Match format 3: <p t="..." d="...">text</p>
  const pRegex = /<p\s+t="(\d+)"\s+d="(\d+)"[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = pRegex.exec(xml)) !== null) {
    const startMs = parseInt(match[1], 10);
    const durationMs = parseInt(match[2], 10);
    const rawText = match[3]
      .replace(/<[^>]+>/g, "")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\n/g, " ")
      .trim();

    if (rawText) {
      const startSec = startMs / 1000;
      const endSec = (startMs + durationMs) / 1000;
      cues.push({
        start: startSec,
        end: endSec,
        duration: durationMs / 1000,
        timestamp: formatTimestamp(startSec),
        text: rawText,
      });
    }
  }

  // Match format 1: <text start="..." dur="...">text</text>
  if (cues.length === 0) {
    const textRegex = /<text\s+start="([\d.]+)"\s+dur="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/gi;
    while ((match = textRegex.exec(xml)) !== null) {
      const startSec = parseFloat(match[1]);
      const durSec = parseFloat(match[2]);
      const rawText = match[3]
        .replace(/<[^>]+>/g, "")
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/\n/g, " ")
        .trim();

      if (rawText) {
        cues.push({
          start: startSec,
          end: startSec + durSec,
          duration: durSec,
          timestamp: formatTimestamp(startSec),
          text: rawText,
        });
      }
    }
  }

  return cues;
}

/**
 * Pure JavaScript / Edge fetch for YouTube Timedtext Subtitles
 * Uses InnerTube API + session cookie forward to bypass YouTube timedtext rate-limits.
 */
async function fetchYouTubeCaptionsEdge(videoId: string, lang = ""): Promise<EdgeCaptionResult | null> {
  try {
    const ua =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";
    const mobileUa = "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip";

    let title = "";
    let duration = 0;
    let thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    let captionTracks: any[] = [];
    let cookieHeader = "";

    // 1. Direct InnerTube Player API with official Android keys (never blocked by web consent walls)
    const innertubeKeys = [
      "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8",
      "AIzaSyAO_FJ2SlqU8Q4VhANkdif-Fvqq1828jzo",
    ];

    for (const apiKey of innertubeKeys) {
      try {
        const itRes = await fetch(
          `https://www.youtube.com/youtubei/v1/player?key=${apiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "User-Agent": mobileUa,
              "X-YouTube-Client-Name": "3",
              "X-YouTube-Client-Version": "20.10.38",
            },
            body: JSON.stringify({
              context: {
                client: {
                  clientName: "ANDROID",
                  clientVersion: "20.10.38",
                  hl: "en",
                  gl: "US",
                },
              },
              videoId,
            }),
          }
        );

        if (itRes.ok) {
          const playerJson = (await itRes.json()) as any;
          const tracks =
            playerJson?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
          if (Array.isArray(tracks) && tracks.length > 0) {
            captionTracks = tracks;
          }
          if (playerJson?.videoDetails) {
            title = playerJson.videoDetails.title || "";
            duration = parseInt(playerJson.videoDetails.lengthSeconds || "0", 10);
            const thumbs = playerJson.videoDetails.thumbnail?.thumbnails;
            if (Array.isArray(thumbs) && thumbs.length > 0) {
              thumbnail = thumbs[thumbs.length - 1].url || thumbnail;
            }
          }
          if (captionTracks.length > 0) break;
        }
      } catch (err) {
        console.warn("[InnerTube Android API Error]:", err);
      }
    }

    // 2. Fallback: Visit video page if InnerTube didn't return tracks
    if (captionTracks.length === 0) {
      try {
        const videoPageRes = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
          headers: {
            "User-Agent": ua,
            "Accept-Language": "en-US,en;q=0.9,bn;q=0.8,ar;q=0.7",
          },
        });

        if (videoPageRes.ok) {
          const rawCookies = (videoPageRes.headers as any).getSetCookie
            ? (videoPageRes.headers as any).getSetCookie()
            : [videoPageRes.headers.get("set-cookie") || ""];

          cookieHeader = (Array.isArray(rawCookies) ? rawCookies : [rawCookies])
            .map((c: string) => (c || "").split(";")[0])
            .filter(Boolean)
            .join("; ");

          const html = await videoPageRes.text();
          const trackMatch = html.match(/"captionTracks":\s*(\[.+?\])\s*,\s*"/);
          if (trackMatch) {
            captionTracks = JSON.parse(trackMatch[1]);
          }
          const titleMatch = html.match(/<title>([^<]+)<\/title>/);
          if (titleMatch && !title) {
            title = titleMatch[1].replace(" - YouTube", "").trim();
          }
        }
      } catch (htmlErr) {
        console.warn("[Watch HTML fallback error]:", htmlErr);
      }
    }

    if (!Array.isArray(captionTracks) || captionTracks.length === 0) {
      return null;
    }

    // Map available languages
    const availableLanguages = captionTracks.map((t: any) => ({
      code: t.languageCode || "",
      name: t.name?.runs?.[0]?.text || t.name?.simpleText || t.languageCode || "",
    }));

    // Select track: exact or prefix match if lang requested, else first track
    let selectedTrack = captionTracks[0];
    if (lang) {
      const matched = captionTracks.find(
        (t: any) =>
          t.languageCode === lang ||
          t.vssId?.includes(lang) ||
          t.languageCode?.startsWith(lang)
      );
      if (matched) selectedTrack = matched;
    }

    // 3. Fetch timedtext with preserved cookies
    const timedtextUrl = selectedTrack.baseUrl || "";
    if (!timedtextUrl) return null;

    const transcriptRes = await fetch(timedtextUrl, {
      headers: {
        "User-Agent": ua,
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        Referer: "https://www.youtube.com/",
      },
    });

    if (!transcriptRes.ok) return null;
    const bodyText = await transcriptRes.text();
    if (!bodyText || bodyText.length === 0) return null;

    // Parse XML cues
    let segments: TranscriptSegment[] = [];
    if (bodyText.includes("<timedtext") || bodyText.includes("<transcript")) {
      segments = parseTimedTextXml(bodyText);
    } else {
      // Try JSON3 parsing
      try {
        const json3 = JSON.parse(bodyText);
        const events = json3?.events || [];
        for (const ev of events) {
          if (!ev.segs || !Array.isArray(ev.segs)) continue;
          const startMs = ev.tStartMs || 0;
          const durationMs = ev.dDurationMs || 0;
          const text = ev.segs
            .map((s: any) => s.utf8 || "")
            .join("")
            .replace(/\n/g, " ")
            .trim();

          if (!text) continue;
          const startSec = startMs / 1000;
          const endSec = (startMs + durationMs) / 1000;
          segments.push({
            start: startSec,
            end: endSec,
            duration: durationMs / 1000,
            timestamp: formatTimestamp(startSec),
            text,
          });
        }
      } catch {}
    }

    if (segments.length === 0) return null;

    return {
      segments,
      title: title || `YouTube Video (${videoId})`,
      duration: duration || segments[segments.length - 1]?.end || 0,
      thumbnail,
      languageCode: selectedTrack.languageCode || "",
      availableLanguages,
    };
  } catch (err) {
    console.warn("[Edge YouTube Captions Fetch Error]:", err);
    return null;
  }
}

const reqSchema = z.object({
  url: z.string().trim().min(3),
  lang: z.string().trim().optional().default(""),
});

async function processTranscribeRequest(url: string, lang = "") {
  if (!url || url.length < 3) {
    return Response.json(
      { ok: false, error: "invalid_url", message: "সঠিক ভিডিও লিংক প্রদান করুন।" },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const ytId = extractYouTubeId(url);

  // 1. TIER 1: Edge Native YouTube Fetch (Sub-second latency)
  if (ytId) {
    const edgeData = await fetchYouTubeCaptionsEdge(ytId, lang);
    if (edgeData && edgeData.segments && edgeData.segments.length > 0) {
      const fullText = edgeData.segments.map((s) => s.text).join(" ");
      const duration = edgeData.duration || edgeData.segments[edgeData.segments.length - 1]?.end || 0;

      return Response.json(
        {
          ok: true,
          source: "youtube",
          videoId: ytId,
          title: edgeData.title || `YouTube Video (${ytId})`,
          thumbnail: edgeData.thumbnail || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
          duration,
          durationFormatted: formatTimestamp(duration),
          totalSegments: edgeData.segments.length,
          fullText,
          segments: edgeData.segments,
          available_languages: edgeData.availableLanguages || [],
        },
        { headers: CORS_HEADERS }
      );
    }
  }

  // 2. TIER 2: Invoke Python helper script (handles long Facebook & YouTube videos)
  try {
    const scriptPath = path.resolve(process.cwd(), "scripts", "transcribe_video.py");
    const winDefaultPython = process.env.LOCALAPPDATA
      ? path.join(process.env.LOCALAPPDATA, "Programs", "Python", "Python312", "python.exe")
      : "python";
    const pythonBin =
      process.env.PYTHON_BIN ||
      (process.platform === "win32" ? winDefaultPython : "python3");
    const cmd = `"${pythonBin}" "${scriptPath}" --url "${url.replace(/"/g, '\\"')}" ${lang ? `--lang "${lang}"` : ""}`;

    const { stdout } = await execAsync(cmd, {
      timeout: 45000,
      maxBuffer: 10 * 1024 * 1024,
    });

    if (stdout) {
      const jsonRes = JSON.parse(stdout.trim());
      if (jsonRes.ok) {
        return Response.json(jsonRes, { headers: CORS_HEADERS });
      }
    }
  } catch (pyErr: any) {
    console.warn("[Python Transcribe Fallback Notice]:", pyErr?.message);
  }

  // If no transcript found
  return Response.json(
    {
      ok: false,
      source: ytId ? "youtube" : "video",
      videoId: ytId || undefined,
      message:
        "ভিডিওটিতে কোনো পূর্ব-রেকর্ডকৃত অটো বা ম্যানুয়াল ক্যাপশন পাওয়া যায়নি। নিচে লাইভ অডিও প্লেয়ার বা স্পিচ রিকগনিশন ব্যবহার করুন।",
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export const Route = createFileRoute("/api/public/transcribe-video")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        try {
          const urlObj = new URL(request.url);
          const url = urlObj.searchParams.get("url") || "";
          const lang = urlObj.searchParams.get("lang") || "";
          return await processTranscribeRequest(url, lang);
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal server error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => ({}));
          const parsed = reqSchema.safeParse(body);
          if (!parsed.success) {
            return Response.json(
              { ok: false, error: "invalid_url", message: "সঠিক ভিডিও লিংক প্রদান করুন।" },
              { status: 400, headers: CORS_HEADERS }
            );
          }
          return await processTranscribeRequest(parsed.data.url, parsed.data.lang);
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal server error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});

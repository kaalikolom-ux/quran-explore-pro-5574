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

/**
 * Pure JavaScript / Edge fetch for YouTube Timedtext Subtitles
 * Works directly on Cloudflare Workers without requiring Python.
 */
async function fetchYouTubeCaptionsEdge(videoId: string, lang = ""): Promise<TranscriptSegment[] | null> {
  try {
    const videoPageRes = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9,bn;q=0.8,ar;q=0.7",
      },
    });

    if (!videoPageRes.ok) return null;
    const html = await videoPageRes.text();

    let captionTracks: any[] = [];
    const jsonMatch = html.match(/"captions":\s*({.+?})\s*,\s*"videoDetails"/);
    if (jsonMatch) {
      try {
        const captionsJson = JSON.parse(jsonMatch[1]);
        captionTracks = captionsJson?.playerCaptionsTracklistRenderer?.captionTracks || [];
      } catch {}
    }

    if (captionTracks.length === 0) {
      const playerMatch = html.match(/ytInitialPlayerResponse\s*=\s*({.+?});(?:var\s|<\/script>)/);
      if (playerMatch) {
        try {
          const parsed = JSON.parse(playerMatch[1]);
          captionTracks = parsed?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
        } catch {}
      }
    }

    if (!Array.isArray(captionTracks) || captionTracks.length === 0) {
      return null;
    }

    // Find requested language or fallback to first available track
    let selectedTrack = captionTracks[0];
    if (lang) {
      const matched = captionTracks.find(
        (t: any) =>
          t.languageCode === lang || t.vssId?.includes(lang)
      );
      if (matched) selectedTrack = matched;
    }

    const transcriptUrl = selectedTrack.baseUrl + "&fmt=json3";
    const transcriptRes = await fetch(transcriptUrl);
    if (!transcriptRes.ok) return null;

    const transcriptJson = (await transcriptRes.json()) as any;
    const events = transcriptJson?.events || [];

    const segments: TranscriptSegment[] = [];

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

    return segments.length > 0 ? segments : null;
  } catch (err) {
    console.warn("[Edge YouTube Captions Fetch Error]:", err);
    return null;
  }
}

const reqSchema = z.object({
  url: z.string().trim().min(3),
  lang: z.string().trim().optional().default(""),
});

export const Route = createFileRoute("/api/public/transcribe-video")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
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

          const { url, lang } = parsed.data;
          const ytId = extractYouTubeId(url);

          // 1. TIER 1: Edge Native YouTube Fetch (Sub-second latency)
          if (ytId) {
            const edgeSegments = await fetchYouTubeCaptionsEdge(ytId, lang);
            if (edgeSegments && edgeSegments.length > 0) {
              const fullText = edgeSegments.map((s) => s.text).join(" ");
              const duration = edgeSegments[edgeSegments.length - 1]?.end || 0;

              return Response.json(
                {
                  ok: true,
                  source: "youtube",
                  videoId: ytId,
                  title: `YouTube Video (${ytId})`,
                  thumbnail: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
                  duration,
                  durationFormatted: formatTimestamp(duration),
                  totalSegments: edgeSegments.length,
                  fullText,
                  segments: edgeSegments,
                },
                { headers: CORS_HEADERS }
              );
            }
          }

          // 2. TIER 2: Invoke Python helper script (handles long Facebook & YouTube videos)
          try {
            const scriptPath = path.resolve(process.cwd(), "scripts", "transcribe_video.py");
            const pythonBin =
              process.env.PYTHON_BIN ||
              (process.platform === "win32"
                ? "C:\\Users\\Alam M\\AppData\\Local\\Programs\\Python\\Python312\\python.exe"
                : "python3");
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

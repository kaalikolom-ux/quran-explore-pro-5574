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
  timedtextUrl?: string;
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
 * Implements youtube_transcript_api's exact session flow:
 * 1. Visit watch page to establish fresh visitor session & capture cookies + INNERTUBE_API_KEY
 * 2. If ytInitialPlayerResponse has clean captionTracks, use them
 * 3. Call InnerTube Player API passing the fresh session cookies (bypasses LOGIN_REQUIRED)
 * 4. Fetch signed timedtext baseUrl with the session cookies and parse XML cues
 */
async function fetchYouTubeCaptionsEdge(videoId: string, lang = "", debugLogs: string[] = []): Promise<EdgeCaptionResult | null> {
  try {
    const desktopUa =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
    const androidUa = "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip";
    const iosUa = "com.google.ios.youtube/21.26.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)";

    let title = "";
    let duration = 0;
    let thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    let captionTracks: any[] = [];
    let cookieHeader = "";
    let innertubeApiKey = "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8";

    // STEP 1: Fetch YouTube watch HTML page to acquire fresh session cookies & API key
    try {
      debugLogs.push(`Fetching watch page for ${videoId}...`);
      const pageRes = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
        headers: {
          "User-Agent": desktopUa,
          "Accept-Language": "en-US,en;q=0.9,bn;q=0.8,ar;q=0.7",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      });

      debugLogs.push(`Watch page HTTP status: ${pageRes.status}`);
      if (pageRes.ok) {
        // Collect all set-cookie headers
        const rawCookies = (pageRes.headers as any).getSetCookie
          ? (pageRes.headers as any).getSetCookie()
          : [pageRes.headers.get("set-cookie") || ""];

        cookieHeader = (Array.isArray(rawCookies) ? rawCookies : [rawCookies])
          .map((c: string) => (c || "").split(";")[0])
          .filter(Boolean)
          .join("; ");

        debugLogs.push(`Session cookies captured: ${Boolean(cookieHeader)} (${cookieHeader.length} chars)`);

        const html = await pageRes.text();

        // Extract dynamic INNERTUBE_API_KEY from watch page
        const keyMatch = html.match(/"INNERTUBE_API_KEY":\s*"([a-zA-Z0-9_-]+)"/);
        if (keyMatch && keyMatch[1]) {
          innertubeApiKey = keyMatch[1];
          debugLogs.push(`Extracted INNERTUBE_API_KEY: ${innertubeApiKey.slice(0, 10)}...`);
        }

        // Extract title
        const titleMatch = html.match(/<title>([^<]+)<\/title>/);
        if (titleMatch) {
          title = titleMatch[1].replace(" - YouTube", "").trim();
        }

        // Check if ytInitialPlayerResponse contains captionTracks
        const playerResponseMatch = html.match(/ytInitialPlayerResponse\s*=\s*({.+?});(?:var\s+meta|<\/script|\n)/s);
        if (playerResponseMatch) {
          try {
            const parsed = JSON.parse(playerResponseMatch[1]);
            const pTracks = parsed?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
            if (Array.isArray(pTracks) && pTracks.length > 0) {
              captionTracks = pTracks;
              debugLogs.push(`Found ${pTracks.length} caption tracks in watch page ytInitialPlayerResponse`);
            }
            if (parsed?.videoDetails?.title) {
              title = parsed.videoDetails.title;
            }
            if (parsed?.videoDetails?.lengthSeconds) {
              duration = parseInt(parsed.videoDetails.lengthSeconds, 10);
            }
          } catch {}
        }
      }
    } catch (pageErr: any) {
      debugLogs.push(`Watch page error: ${pageErr?.message}`);
    }

    // STEP 2: If captionTracks need fresh signed baseUrl, query InnerTube player API with session cookies
    // InnerTube returns signed baseUrl with valid expiry
    const clientConfigs = [
      {
        name: "ANDROID",
        userAgent: androidUa,
        headerClientName: "3",
        headerClientVersion: "20.10.38",
        context: {
          client: {
            clientName: "ANDROID",
            clientVersion: "20.10.38",
            hl: "en",
            gl: "US",
          },
        },
      },
      {
        name: "IOS",
        userAgent: iosUa,
        headerClientName: "5",
        headerClientVersion: "21.26.4",
        context: {
          client: {
            clientName: "IOS",
            clientVersion: "21.26.4",
            deviceMake: "Apple",
            deviceModel: "iPhone16,2",
            osName: "iPhone",
            osVersion: "18.3.2.22D82",
            hl: "en",
            gl: "US",
          },
        },
      },
    ];

    for (const c of clientConfigs) {
      try {
        debugLogs.push(`Invoking InnerTube ${c.name} with session cookies...`);
        const itRes = await fetch(`https://www.youtube.com/youtubei/v1/player?key=${innertubeApiKey}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": c.userAgent,
            "X-YouTube-Client-Name": c.headerClientName,
            "X-YouTube-Client-Version": c.headerClientVersion,
            ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            Referer: `https://www.youtube.com/watch?v=${videoId}`,
          },
          body: JSON.stringify({
            context: c.context,
            videoId,
          }),
        });

        debugLogs.push(`InnerTube ${c.name} HTTP: ${itRes.status}`);
        if (itRes.ok) {
          const json = (await itRes.json()) as any;
          const status = json?.playabilityStatus?.status || "none";
          const reason = json?.playabilityStatus?.reason || "";
          debugLogs.push(`InnerTube ${c.name} status: ${status} ${reason ? `(${reason})` : ""}`);

          const itTracks = json?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
          if (Array.isArray(itTracks) && itTracks.length > 0) {
            captionTracks = itTracks;
            debugLogs.push(`Acquired ${itTracks.length} signed caption tracks via InnerTube ${c.name}`);
            if (json?.videoDetails?.title && !title) {
              title = json.videoDetails.title;
            }
            if (json?.videoDetails?.lengthSeconds && !duration) {
              duration = parseInt(json.videoDetails.lengthSeconds, 10);
            }
            break;
          }
        }
      } catch (itErr: any) {
        debugLogs.push(`InnerTube ${c.name} exception: ${itErr?.message}`);
      }
    }

    if (!Array.isArray(captionTracks) || captionTracks.length === 0) {
      debugLogs.push(`No captionTracks found after watch page and InnerTube queries.`);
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

    debugLogs.push(`Selected track: ${selectedTrack.languageCode || "unknown"} (baseUrl exists: ${Boolean(selectedTrack.baseUrl)})`);

    // STEP 3: Fetch timedtext with clean URL and session cookies
    let timedtextUrl = selectedTrack.baseUrl || "";
    if (!timedtextUrl) {
      debugLogs.push(`No baseUrl on selectedTrack`);
      return null;
    }

    // Strip srv3 if present so YouTube returns standard timedtext XML
    timedtextUrl = timedtextUrl.replace("&fmt=srv3", "");

    debugLogs.push(`Fetching timedtext: ${timedtextUrl.slice(0, 100)}...`);
    let transcriptRes = await fetch(timedtextUrl, {
      headers: {
        "User-Agent": androidUa,
        "Accept-Language": "en-US,en;q=0.9",
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
    });

    // Fallback without headers if Android UA is challenged
    if (!transcriptRes.ok) {
      debugLogs.push(`timedtext with Android UA failed (${transcriptRes.status}), retrying with default headers...`);
      transcriptRes = await fetch(timedtextUrl, {
        headers: {
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
    }

    // Fallback via video.google.com domain
    if (!transcriptRes.ok) {
      const googleTimedtextUrl = timedtextUrl.replace(
        "https://www.youtube.com/api/timedtext",
        "https://video.google.com/timedtext"
      );
      debugLogs.push(`timedtext retry via video.google.com...`);
      transcriptRes = await fetch(googleTimedtextUrl, {
        headers: {
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
    }

    debugLogs.push(`timedtext HTTP status: ${transcriptRes.status}`);
    if (!transcriptRes.ok) {
      const ttErr = await transcriptRes.text().catch(() => "");
      debugLogs.push(`timedtext err body: ${ttErr.slice(0, 200)}`);
      // Return track info and timedtextUrl so client browser can fetch it directly without datacenter IP limits
      return {
        segments: [],
        title: title || `YouTube Video (${videoId})`,
        duration: duration || 0,
        thumbnail,
        languageCode: selectedTrack.languageCode || "",
        availableLanguages,
        timedtextUrl,
      };
    }

    const bodyText = await transcriptRes.text();
    debugLogs.push(`timedtext body length: ${bodyText ? bodyText.length : 0}`);
    if (!bodyText || bodyText.length === 0) return null;

    // Parse XML cues
    let segments: TranscriptSegment[] = [];
    if (bodyText.includes("<timedtext") || bodyText.includes("<transcript")) {
      segments = parseTimedTextXml(bodyText);
      debugLogs.push(`parseTimedTextXml returned ${segments.length} segments`);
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
        debugLogs.push(`json3 parsed ${segments.length} segments`);
      } catch (jErr: any) {
        debugLogs.push(`json3 parse error: ${jErr?.message}`);
      }
    }

    if (segments.length === 0) {
      debugLogs.push(`segments array is empty`);
      return null;
    }

    return {
      segments,
      title: title || `YouTube Video (${videoId})`,
      duration: duration || segments[segments.length - 1]?.end || 0,
      thumbnail,
      languageCode: selectedTrack.languageCode || "",
      availableLanguages,
    };
  } catch (err: any) {
    debugLogs.push(`fetchYouTubeCaptionsEdge fatal: ${err?.message}`);
    console.warn("[Edge YouTube Captions Fetch Error]:", err);
    return null;
  }
}

const reqSchema = z.object({
  url: z.string().trim().min(3),
  lang: z.string().trim().optional().default(""),
});

async function processTranscribeRequest(url: string, lang = "") {
  const debugLogs: string[] = [];

  if (!url || url.length < 3) {
    return Response.json(
      { ok: false, error: "invalid_url", message: "সঠিক ভিডিও লিংক প্রদান করুন।" },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const ytId = extractYouTubeId(url);
  debugLogs.push(`Extracted ytId: ${ytId || "none"}`);

  // 1. TIER 1: Edge Native YouTube Fetch (Sub-second latency)
  if (ytId) {
    const edgeData = await fetchYouTubeCaptionsEdge(ytId, lang, debugLogs);
    if (edgeData) {
      if (edgeData.segments && edgeData.segments.length > 0) {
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
      } else if (edgeData.timedtextUrl) {
        return Response.json(
          {
            ok: true,
            source: "youtube",
            videoId: ytId,
            title: edgeData.title || `YouTube Video (${ytId})`,
            thumbnail: edgeData.thumbnail || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
            duration: edgeData.duration || 0,
            durationFormatted: formatTimestamp(edgeData.duration || 0),
            totalSegments: 0,
            fullText: "",
            segments: [],
            timedtextUrl: edgeData.timedtextUrl,
            needsClientFetch: true,
            available_languages: edgeData.availableLanguages || [],
            message: "ভিডিওটির স্পিচ ট্র্যাক সফলভাবে পাওয়া গেছে।",
            debug: debugLogs,
          },
          { headers: CORS_HEADERS }
        );
      }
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
    debugLogs.push(`Python fallback error: ${pyErr?.message}`);
    console.warn("[Python Transcribe Fallback Notice]:", pyErr?.message);
  }

  // If no transcript found
  return Response.json(
    {
      ok: false,
      source: ytId ? "youtube" : "video",
      videoId: ytId || undefined,
      debug: debugLogs,
      message:
        "ভিডিওটির এআই স্পিচ-টু-টেক্সট ট্র্যাক সরাসরি উদ্ধার করা যায়নি। ভিডিওটি চালু করে নিচের 'লাইভ স্পিচ শুনুন' বাটনে ক্লিক করুন — এআই সরাসরি ভয়েস শুনে প্রতিটি কথা টাইমস্ট্যাম্পসহ লিখে দেবে।",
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

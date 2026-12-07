import { createFileRoute } from "@tanstack/react-router";
import { getCloudflareAI } from "../../../lib/cloudflare-ai";

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const CHROMIUM_FULL_VERSION = "143.0.3650.75";
const SEC_MS_GEC_VERSION = `2-${CHROMIUM_FULL_VERSION}`;
const WIN_EPOCH = 11644473600n;

// Edge ReadAloud DRM v2 lookup tables & state constants
const SHA256_INITIAL = [
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
  0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
];
const SHA256_STATE = [
  0xfd9fbea2, 0x91243ce7, 0xbe499094, 0xcd2e1e0a,
  0x6c006f49, 0x04bd35ab, 0xfeb0a7e4, 0x03effbd2,
];
const SHA256_SCHEDULE = [
  0xeb24bf9e, 0x1558691f, 0xa0c09ee2, 0x0cfa32ba,
  0xa622ee8c, 0xd1dd9491, 0xc0dd25a0, 0xf9e70ab6,
  0xf0c31573, 0x7058ce4e, 0x7188e606, 0x00e5ab33,
  0xd258b060, 0x72766564,
];
const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];
const SHA256_ADJUSTMENT = 0xc9dc06a7;
const SHA256_BLOCK_K = SHA256_K.map((v, i) => (i === 14 ? SHA256_ADJUSTMENT : v));
const SHA256_SIGMA0_ADJ = 0x059c0b80;
const SHA256_SIGMA1_ADJ = 0x000b92c0;

const CS64_COEFFICIENTS: readonly [number, number][] = [
  [0xe82e91b1, 0xb32700d0],
  [0x44de24c6, 0x88dff51d],
  [0x3beb65bc, 0x29514038],
  [0xc89c5933, 0xb328cbdf],
  [0x8d1ec211, 0xd405b4d5],
  [0x314ef5d5, 0x26e55f3c],
  [0xe92491b1, 0x607801c6],
  [0xf0a5b9d5, 0x82b2c1fb],
  [0x06064cf3, 0xfa51a3da],
  [0xda79fa60, 0x207cc464],
  [0xbed20560, 0x3c3c74f3],
  [0x89f9c9f8, 0xd2d14b61],
  [0x35fa38c6, 0xbb04a2c1],
  [0xcb49e3c6, 0xc5626167],
];
const CS64_FACTOR = 0x82893933;
const CS64_ADJ0 = 0xf2f90b1a;
const CS64_ADJ1 = 0x0b1a0000;

let edgeClockSkewSeconds = 0;
let edgeBlockedUntilMs = 0;

const rotr = (v: number, n: number): number => ((v >>> n) | (v << (32 - n))) >>> 0;
const rol16 = (v: number): number => ((v << 16) | (v >>> 16)) >>> 0;
const sigma0 = (v: number): number => ((v >>> 7) ^ (v << 25) ^ (v >>> 18) ^ (v << 14) ^ (v >>> 3)) >>> 0;
const sigma1 = (v: number): number => ((v >>> 17) ^ (v << 15) ^ (v >>> 19) ^ (v << 13) ^ (v >>> 10)) >>> 0;

function expandSchedule(words: number[], firstWord = 16): void {
  for (let i = firstWord; i < 64; i++) {
    const x = words[i - 2]!;
    const y = words[i - 15]!;
    words.push((sigma1(x) + words[i - 7]! + sigma0(y) + words[i - 16]!) >>> 0);
  }
}

function sha256Rounds(state: number[], words: number[], firstRound = 0): number[] {
  let [a, b, c, d, e, f, g, h] = state as [number, number, number, number, number, number, number, number];
  const constants = firstRound === 14 ? SHA256_BLOCK_K : SHA256_K;
  for (let i = firstRound; i < 64; i++) {
    const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
    const ch = ((e & f) ^ (~e & g)) >>> 0;
    const t1 = (h + S1 + ch + constants[i]! + words[i]!) >>> 0;
    const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
    const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
    const t2 = (S0 + maj) >>> 0;
    h = g;
    g = f;
    f = e;
    e = (d + t1) >>> 0;
    d = c;
    c = b;
    b = a;
    a = (t1 + t2) >>> 0;
  }
  return [a, b, c, d, e, f, g, h];
}

function sha256InitV2(head7: Uint8Array): number[] {
  const words = new Array<number>(14).fill(0);
  words.push(((head7[0]! << 16) | (head7[1]! << 8) | head7[2]!) >>> 0);
  words.push(((head7[3]! << 24) | (head7[4]! << 16) | (head7[5]! << 8) | head7[6]!) >>> 0);
  for (let i = 16; i < 30; i++) {
    let val = SHA256_SCHEDULE[i - 16]!;
    if (i - 2 >= 14) {
      val = (val + (i === 16 ? (sigma1(words[i - 2]!) ^ SHA256_SIGMA1_ADJ) >>> 0 : sigma1(words[i - 2]!))) >>> 0;
    }
    if (i - 7 >= 14) {
      val = (val + words[i - 7]!) >>> 0;
    }
    if (i - 15 >= 14) {
      val = (val + (i === 29 ? (sigma0(words[i - 15]!) ^ SHA256_SIGMA0_ADJ) >>> 0 : sigma0(words[i - 15]!))) >>> 0;
    }
    words.push(val >>> 0);
  }
  words.push(
    (sigma1(words[28]!) + words[23]! + sigma0(words[15]!) + words[14]! + SHA256_ADJUSTMENT - SHA256_K[14]!) >>> 0,
  );
  expandSchedule(words, 31);
  const working = sha256Rounds(SHA256_STATE, words, 14);
  return SHA256_INITIAL.map((x, idx) => (x + working[idx]!) >>> 0);
}

function customSha256V2(data: Uint8Array): Uint8Array {
  const length = 57 + data.length;
  const zeroPadLen = ((55 - (length % 64)) + 64) % 64;
  const tailLen = data.length - 7;
  const padded = new Uint8Array(tailLen + 1 + zeroPadLen + 8);
  padded.set(data.subarray(7), 0);
  padded[tailLen] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setBigUint64(padded.length - 8, BigInt(length) * 8n, false);

  let state = sha256InitV2(data.subarray(0, 7));
  for (let offset = 0; offset < padded.length; offset += 64) {
    const words: number[] = [];
    for (let j = 0; j < 16; j++) {
      words.push(dv.getUint32(offset + j * 4, false));
    }
    expandSchedule(words, 16);
    const working = sha256Rounds(state, words, 0);
    state = state.map((x, idx) => (x + working[idx]!) >>> 0);
  }
  const out = new Uint8Array(32);
  const outDv = new DataView(out.buffer);
  state.forEach((v, i) => outDv.setUint32(i * 4, v, false));
  return out;
}

function cs64Digest(data: Uint8Array, digest: Uint8Array): Uint8Array {
  const dv = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const keyA = (dv.getUint32(0, true) | 1) >>> 0;
  const keyB = (dv.getUint32(4, true) | 1) >>> 0;
  const factorA = Math.imul(keyA, CS64_FACTOR) >>> 0;
  const factorB = Math.imul(keyB, CS64_FACTOR) >>> 0;
  const terms = CS64_COEFFICIENTS.map(([c], idx) => Math.imul(c, idx % 2 === 0 ? factorA : factorB) >>> 0);
  const offsets = CS64_COEFFICIENTS.map(([, o]) => o >>> 0);

  const prefixed = new Uint8Array(1 + data.length);
  prefixed[0] = 0;
  prefixed.set(data, 1);
  const padBytes = ((-prefixed.length % 4) + 4) % 4;
  const buf = new Uint8Array(prefixed.length + padBytes);
  buf.set(prefixed);
  const leDv = new DataView(buf.buffer);
  const words: number[] = [];
  for (let i = 0; i < buf.length; i += 4) {
    words.push(leDv.getUint32(i, true));
  }
  if (words.length % 2 === 1) words.push(0);

  words.forEach((word, index) => {
    let term = Math.imul(word, index % 2 === 0 ? keyA : keyB) >>> 0;
    let offset = Math.imul(rol16(word), index % 2 === 0 ? 0xef0569fb : 0xc31713db) >>> 0;
    if (index === 0) {
      term = (term + Math.imul(CS64_ADJ0, factorA)) >>> 0;
      offset = (offset + CS64_ADJ1) >>> 0;
    }
    terms.push(term);
    offsets.push(offset);
  });

  let swapAcc = 0;
  let swapLast = 0;
  let state = 0;
  let acc = 0;
  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i]!;
    const y = terms[i + 1]!;
    let t = rol16((offsets[i]! + x) >>> 0);
    let q = Math.imul(t, 0x76f50f34) >>> 0;
    swapAcc = (swapAcc + ((Math.imul(rol16(q), 0xc3efea97) + q) >>> 0)) >>> 0;
    t = rol16((offsets[i + 1]! + y) >>> 0);
    q = Math.imul(t, 0x1881ce3c) >>> 0;
    swapLast = (Math.imul(rol16(q), 0x35bd1ec9) + q) >>> 0;
    swapAcc = (swapAcc + swapLast) >>> 0;

    state = (Math.imul(state, keyA) + x) >>> 0;
    state = Math.imul(rol16(state), 0xcf98b111) >>> 0;
    state = Math.imul(rol16(state), 0x87085b9f) >>> 0;
    state = Math.imul(rol16(state), 0x12ceb96d) >>> 0;
    state = Math.imul(rol16(state), 0x257e1d83) >>> 0;
    acc = (acc + state) >>> 0;
    t = (Math.imul(state, keyB) + y) >>> 0;
    t = Math.imul(rol16(t), 0xa27416f5) >>> 0;
    t = Math.imul(rol16(t), 0xd38396ff) >>> 0;
    state = Math.imul(rol16(Math.imul(rol16(t), 0x7c932b89) >>> 0), 0xbfa49f69) >>> 0;
    acc = (acc + state) >>> 0;
  }

  const out = new Uint8Array(8);
  const outDv = new DataView(out.buffer);
  outDv.setUint32(0, (swapLast ^ state) >>> 0, true);
  outDv.setUint32(4, (swapAcc ^ acc) >>> 0, true);
  return out;
}

function bytesToUpperHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

function generateSecMsGecV2(): string {
  const unixSec = Math.floor(Date.now() / 1000 + edgeClockSkewSeconds);
  let ticks = BigInt(unixSec) + WIN_EPOCH;
  ticks -= ticks % 300n;
  ticks *= 10000000n;
  const data = new TextEncoder().encode(`${ticks}${TRUSTED_CLIENT_TOKEN}`);
  const sha = customSha256V2(data);
  const cs64 = cs64Digest(data, sha);
  return `${bytesToUpperHex(cs64)}-${bytesToUpperHex(sha)}`;
}

function generateMuid(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return bytesToUpperHex(bytes);
}

function cleanSpeakableText(text: string): string {
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/\[\d+\]/g, "")
    .replace(/[\{\}\[\]\<\>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isAudioPayloadValid(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 256) return false;
  // Guard against HTML/JSON error bodies accidentally treated as MP3
  const head = bytes[0];
  if (head === 0x3c /* '<' */ || head === 0x7b /* '{' */) return false;
  return true;
}

function stripId3Header(chunk: Uint8Array): Uint8Array {
  // Strip ID3v2 header ("ID3") on concatenated MP3 segments so browsers stream smoothly
  if (chunk.byteLength > 10 && chunk[0] === 0x49 && chunk[1] === 0x44 && chunk[2] === 0x33) {
    const size =
      ((chunk[6]! & 0x7f) << 21) |
      ((chunk[7]! & 0x7f) << 14) |
      ((chunk[8]! & 0x7f) << 7) |
      (chunk[9]! & 0x7f);
    const bodyStart = 10 + size;
    if (bodyStart > 0 && bodyStart < chunk.byteLength) {
      return chunk.subarray(bodyStart);
    }
  }
  return chunk;
}

function concatMp3Chunks(chunks: Uint8Array[]): Uint8Array {
  if (chunks.length === 1) return chunks[0]!;
  const normalized = chunks.map((chunk, idx) => (idx === 0 ? chunk : stripId3Header(chunk)));
  const totalLength = normalized.reduce((acc, c) => acc + c.byteLength, 0);
  const merged = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of normalized) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

function splitTtsText(text: string, maxLen = 175, maxChunks = 12): string[] {
  if (text.length <= maxLen) return [text];

  const chunks: string[] = [];
  let remaining = text.trim();

  while (remaining.length > 0 && chunks.length < maxChunks) {
    if (remaining.length <= maxLen || chunks.length === maxChunks - 1) {
      chunks.push(remaining.slice(0, maxLen).trim());
      break;
    }

    const slice = remaining.slice(0, maxLen);
    let splitIdx = -1;

    // Prefer natural sentence boundaries, then commas/whitespace
    for (const sep of ["।", ".", "!", "?", ";", ":", "—", ",", " "]) {
      const idx = slice.lastIndexOf(sep);
      if (idx >= Math.floor(maxLen * 0.4)) {
        splitIdx = idx + 1;
        break;
      }
    }
    if (splitIdx <= 0) splitIdx = maxLen;

    const part = remaining.slice(0, splitIdx).trim();
    if (part) chunks.push(part);
    remaining = remaining.slice(splitIdx).trim();
  }

  return chunks.filter(Boolean);
}

async function toUint8Array(raw: any): Promise<Uint8Array | null> {
  if (!raw) return null;
  if (raw instanceof Uint8Array) return raw;
  if (raw instanceof ArrayBuffer) return new Uint8Array(raw);
  if (typeof Blob !== "undefined" && raw instanceof Blob) {
    return new Uint8Array(await raw.arrayBuffer());
  }
  if (typeof ReadableStream !== "undefined" && raw instanceof ReadableStream) {
    return new Uint8Array(await new Response(raw).arrayBuffer());
  }
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(raw)) {
    return new Uint8Array(raw.buffer, raw.byteOffset, raw.length);
  }
  if (typeof raw === "object" && "byteLength" in raw) {
    if ("buffer" in raw && raw.buffer instanceof ArrayBuffer) {
      return new Uint8Array(raw.buffer, raw.byteOffset || 0, raw.byteLength);
    }
    return new Uint8Array(raw);
  }
  return null;
}

function resolveSsmlProsody(voice: string, lang: string): { pitch: string; rate: string } {
  const isBengali = lang.toLowerCase().startsWith("bn") || voice.startsWith("bn-");
  // Deep, heavy resonant male voice with crisp, fluent recitation pace
  if (isBengali) {
    return { pitch: "-14Hz", rate: "-2%" };
  }
  return { pitch: "-10Hz", rate: "+0%" };
}

async function openEdgeWebSocket(
  cleanText: string,
  voice: string,
  lang: string,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  if (signal?.aborted) {
    throw new Error("Aborted");
  }
  const secMsGec = generateSecMsGecV2();
  const connectionId = crypto.randomUUID().replace(/-/g, "");
  const endpointParams = `TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&ConnectionId=${connectionId}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}`;
  const wssUrl = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?${endpointParams}`;
  const httpsUrl = `https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?${endpointParams}`;

  const headers: Record<string, string> = {
    Upgrade: "websocket",
    Connection: "Upgrade",
    Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
    Pragma: "no-cache",
    "Cache-Control": "no-cache",
    "Accept-Encoding": "gzip, deflate, br, zstd",
    "Accept-Language": "en-US,en;q=0.9",
    Cookie: `muid=${generateMuid()};`,
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
  };

  let ws: any;
  const isCloudflare =
    typeof (globalThis as any).WebSocketPair !== "undefined" ||
    (typeof navigator !== "undefined" && navigator.userAgent?.includes("Cloudflare-Workers"));

  if (isCloudflare) {
    const resp = await fetch(httpsUrl, { headers });
    ws = (resp as any).webSocket;
    if (!ws) {
      const serverDate = resp.headers.get("date");
      if (resp.status === 403 && serverDate) {
        const parsedMs = Date.parse(serverDate);
        if (!Number.isNaN(parsedMs)) {
          edgeClockSkewSeconds = parsedMs / 1000 - Date.now() / 1000;
        }
      }
      throw new Error(`Cloudflare outbound WebSocket failed with status ${resp.status}`);
    }
    ws.accept();
  } else {
    try {
      const { default: WebSocketImpl } = await import("ws");
      ws = new WebSocketImpl(wssUrl, { headers });
    } catch {
      const resp = await fetch(httpsUrl, { headers });
      ws = (resp as any).webSocket;
      if (ws) ws.accept();
    }
  }

  if (!ws) {
    throw new Error("Unable to establish WebSocket connection for TTS");
  }

  return new Promise<Uint8Array>((resolve, reject) => {
    const audioChunks: Uint8Array[] = [];
    let pendingProcessing = Promise.resolve();
    let settled = false;

    const onAbort = () => {
      fail(new Error("Edge TTS hedged request aborted"));
    };

    const cleanup = () => {
      clearTimeout(firstByteTimeout);
      clearTimeout(timeout);
      if (signal) {
        signal.removeEventListener("abort", onAbort);
      }
      try {
        ws.close();
      } catch {}
    };

    const fail = (err: Error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    };

    if (signal) {
      if (signal.aborted) {
        fail(new Error("Aborted"));
        return;
      }
      signal.addEventListener("abort", onAbort, { once: true });
    }

    // Abort stalled connections while allowing longer Bengali verses enough synthesis lead time
    const firstByteMs = Math.min(3800, 2200 + cleanText.length * 4);
    const firstByteTimeout = setTimeout(() => {
      if (audioChunks.length === 0) {
        fail(new Error("Edge TTS stalled before first byte"));
      }
    }, firstByteMs);

    const timeout = setTimeout(() => {
      fail(new Error("Edge TTS synthesis timed out"));
    }, 7500);

    const handleTurnEnd = () => {
      if (settled) return;
      settled = true;
      cleanup();
      const totalLength = audioChunks.reduce((acc, c) => acc + c.byteLength, 0);
      if (totalLength === 0) {
        reject(new Error("Edge TTS returned empty audio"));
        return;
      }
      const merged = new Uint8Array(totalLength);
      let offset = 0;
      for (const chunk of audioChunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
      }
      resolve(merged);
    };

    const handleBinaryData = async (raw: any) => {
      const u8 = await toUint8Array(raw);
      if (!u8 || u8.length < 2) return;
      const headerLen = (u8[0]! << 8) | u8[1]!;
      if (2 + headerLen <= u8.length) {
        const headerStr = new TextDecoder().decode(u8.subarray(2, 2 + headerLen));
        if (headerStr.includes("Path:audio")) {
          if (audioChunks.length === 0) {
            clearTimeout(firstByteTimeout);
          }
          audioChunks.push(u8.subarray(2 + headerLen));
        }
      }
    };

    function sendPayload() {
      const requestId = crypto.randomUUID().replace(/-/g, "");
      const ts = new Date().toUTCString().replace("GMT", "+0000");
      ws.send(
        `X-Timestamp:${ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}\r\n`,
      );

      const escapedText = cleanText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");

      const { pitch, rate } = resolveSsmlProsody(voice, lang);
      const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${lang}'><voice name='${voice}'><prosody pitch='${pitch}' rate='${rate}' volume='+0%'>${escapedText}</prosody></voice></speak>`;
      ws.send(`X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${ts}\r\nPath:ssml\r\n\r\n${ssml}`);
    }

    if (typeof ws.on === "function") {
      ws.on("open", sendPayload);
      ws.on("message", (msg: any, isBinary: boolean) => {
        if (!isBinary) {
          const str = typeof msg === "string" ? msg : msg.toString("utf-8");
          if (str.includes("Path:turn.end")) {
            pendingProcessing = pendingProcessing.then(() => handleTurnEnd());
          }
        } else {
          pendingProcessing = pendingProcessing.then(() => handleBinaryData(msg));
        }
      });
      ws.on("error", (err: any) => {
        fail(err instanceof Error ? err : new Error(String(err)));
      });
      ws.on("close", (code: number) => {
        if (!settled && audioChunks.length === 0) {
          fail(new Error(`Edge TTS socket closed early (${code})`));
        }
      });
    } else if (typeof ws.addEventListener === "function") {
      ws.addEventListener("message", (event: any) => {
        if (typeof event.data === "string") {
          if (event.data.includes("Path:turn.end")) {
            pendingProcessing = pendingProcessing.then(() => handleTurnEnd());
          }
        } else {
          pendingProcessing = pendingProcessing.then(() => handleBinaryData(event.data));
        }
      });
      ws.addEventListener("error", (err: any) => {
        fail(new Error(`WebSocket error: ${err?.message || err}`));
      });
      ws.addEventListener("close", (ev: any) => {
        if (!settled && audioChunks.length === 0) {
          fail(new Error(`Edge TTS socket closed early (${ev?.code ?? "unknown"})`));
        }
      });
      sendPayload();
    }
  });
}

async function runValidEdgeAttempt(
  cleanText: string,
  voice: string,
  lang: string,
  signal: AbortSignal,
): Promise<Uint8Array> {
  const audio = await openEdgeWebSocket(cleanText, voice, lang, signal);
  if (!isAudioPayloadValid(audio)) {
    throw new Error(`Invalid audio from ${voice}`);
  }
  return audio;
}

async function synthesizeEdgeSpeech(cleanText: string, voice: string, lang: string): Promise<Uint8Array> {
  const isBengali = lang.toLowerCase().startsWith("bn");
  const backupBn =
    voice === "bn-IN-BashkarNeural"
      ? { voice: "bn-BD-PradeepNeural", lang: "bn-BD" }
      : { voice: "bn-IN-BashkarNeural", lang: "bn-IN" };

  const controller = new AbortController();
  const primary = runValidEdgeAttempt(cleanText, voice, lang, controller.signal);

  // Give primary 850ms alone; if stalled or rejected early, race hedged retries immediately
  const earlyOutcome = await Promise.race([
    primary.then((audio) => ({ ok: true as const, audio })).catch((err) => ({ ok: false as const, err })),
    new Promise<{ pending: true }>((r) => setTimeout(() => r({ pending: true }), 850)),
  ]);

  if ("ok" in earlyOutcome && earlyOutcome.ok) {
    return earlyOutcome.audio;
  }

  const racers: Promise<Uint8Array>[] = [];
  if ("pending" in earlyOutcome) {
    racers.push(primary);
  }
  racers.push(runValidEdgeAttempt(cleanText, voice, lang, controller.signal));
  if (isBengali) {
    racers.push(runValidEdgeAttempt(cleanText, backupBn.voice, backupBn.lang, controller.signal));
  }

  try {
    const winner = await Promise.any(racers);
    controller.abort();
    return winner;
  } catch (aggErr: any) {
    controller.abort();
    const errs = Array.isArray(aggErr?.errors) ? aggErr.errors.map((e: any) => e?.message || e) : [];
    throw new Error(errs.join(" | ") || "All hedged Edge TTS attempts failed");
  }
}

async function synthesizeCloudflareAiEnglish(cleanText: string): Promise<Uint8Array> {
  const ai = getCloudflareAI();
  if (!ai) {
    throw new Error("Cloudflare AI binding unavailable");
  }
  const chunks = splitTtsText(cleanText, 500, 5);
  const audioParts: Uint8Array[] = [];
  for (const chunk of chunks) {
    const result = await ai.run("@cf/deepgram/aura-2-en", {
      text: chunk,
      speaker: "orion",
      encoding: "mp3",
    });
    const bytes = await toUint8Array(result);
    if (!bytes || !isAudioPayloadValid(bytes)) {
      throw new Error("Workers AI returned invalid audio payload");
    }
    audioParts.push(bytes);
  }
  return concatMp3Chunks(audioParts);
}

const GOOGLE_TTS_ENDPOINTS = [
  { host: "https://translate.googleapis.com/translate_tts", client: "tw-ob" },
  { host: "https://translate.google.com/translate_tts", client: "gtx" },
] as const;

async function fetchGoogleChunk(chunk: string, tl: "bn" | "en"): Promise<Uint8Array> {
  let lastError = "Google TTS request failed";
  for (const ep of GOOGLE_TTS_ENDPOINTS) {
    const targetUrl = `${ep.host}?ie=UTF-8&tl=${tl}&client=${ep.client}&q=${encodeURIComponent(chunk)}`;
    try {
      const res = await fetch(targetUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
          Accept: "audio/mpeg, audio/*;q=0.9, */*;q=0.8",
          Referer: "https://translate.google.com/",
        },
      });
      if (!res.ok) {
        lastError = `${ep.host} status ${res.status}`;
        continue;
      }
      const ct = res.headers.get("content-type") || "";
      if (ct && !ct.includes("audio") && !ct.includes("octet-stream")) {
        lastError = `${ep.host} unexpected content-type ${ct}`;
        continue;
      }
      const bytes = new Uint8Array(await res.arrayBuffer());
      if (isAudioPayloadValid(bytes)) {
        return bytes;
      }
      lastError = `${ep.host} returned invalid audio (${bytes.byteLength} bytes)`;
    } catch (err: any) {
      lastError = err?.message || String(err);
    }
  }
  throw new Error(lastError);
}

async function synthesizeGoogleTranslateTts(cleanText: string, tl: "bn" | "en"): Promise<Uint8Array> {
  const chunks = splitTtsText(cleanText, 175, 12);
  if (chunks.length === 0) {
    throw new Error("No TTS chunks generated");
  }

  const parts: Uint8Array[] = [];
  // Fetch in bounded batches of 3 to avoid overwhelming upstream or Worker subrequest limits
  for (let i = 0; i < chunks.length; i += 3) {
    const batch = chunks.slice(i, i + 3);
    const batchResults = await Promise.all(batch.map((c) => fetchGoogleChunk(c, tl)));
    parts.push(...batchResults);
  }

  const merged = concatMp3Chunks(parts);
  if (!isAudioPayloadValid(merged)) {
    throw new Error("Google TTS produced empty or invalid MP3");
  }
  return merged;
}

async function synthesizeWithFallback(
  rawText: string,
  rawVoice?: string,
): Promise<{ audio: Uint8Array; provider: string }> {
  if (!rawText || rawText.trim().length === 0) {
    throw new Error("Text is required for speech synthesis");
  }

  const cleanText = cleanSpeakableText(rawText);
  if (!cleanText) {
    throw new Error("Text contains no speakable characters");
  }

  const isBengali = /[\u0980-\u09FF]/.test(cleanText);
  const voice = rawVoice || (isBengali ? "bn-BD-PradeepNeural" : "en-US-GuyNeural");
  const lang = isBengali ? "bn-BD" : "en-US";
  const errors: string[] = [];

  // 1. Primary: Microsoft Edge Neural AI (DRM v2 + MUID)
  try {
    const edgeAudio = await synthesizeEdgeSpeech(cleanText, voice, lang);
    if (isAudioPayloadValid(edgeAudio)) {
      return { audio: edgeAudio, provider: "edge-neural-v2" };
    }
    errors.push("edge-neural-v2: invalid audio payload");
  } catch (err: any) {
    errors.push(`edge-neural-v2: ${err?.message || err}`);
  }

  // 2. Secondary (English only): Cloudflare Workers AI Deepgram Aura-2
  if (!isBengali) {
    try {
      const cfAudio = await synthesizeCloudflareAiEnglish(cleanText);
      return { audio: cfAudio, provider: "cloudflare-ai-aura2" };
    } catch (err: any) {
      errors.push(`cloudflare-ai-aura2: ${err?.message || err}`);
    }
  }

  // 3. Reliable multi-chunk Neural/WaveNet fallback (Bengali & English)
  try {
    const googleAudio = await synthesizeGoogleTranslateTts(cleanText, isBengali ? "bn" : "en");
    return { audio: googleAudio, provider: "google-tts" };
  } catch (err: any) {
    errors.push(`google-tts: ${err?.message || err}`);
  }

  throw new Error(errors.join(" | "));
}

async function handleTtsRequest(text: string, voice?: string): Promise<Response> {
  if (!text) {
    return Response.json({ error: "missing_text" }, { status: 400 });
  }
  try {
    const { audio, provider } = await synthesizeWithFallback(text, voice);
    const isMaleNeural = provider !== "google-tts";
    const bodyBuffer = audio.buffer.slice(audio.byteOffset, audio.byteOffset + audio.byteLength) as ArrayBuffer;
    return new Response(bodyBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.byteLength),
        // Never cache female Google fallback at Edge/Browser; only cache true male Neural voices
        "Cache-Control": isMaleNeural ? "public, max-age=604800, s-maxage=604800" : "no-store",
        "X-TTS-Provider": provider,
        "X-TTS-Gender": isMaleNeural ? "male" : "female-fallback",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err: any) {
    console.error("TTS synthesis error:", err);
    return Response.json(
      { error: "synthesis_failed", message: err?.message || String(err) },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}

export const Route = createFileRoute("/api/public/tts")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const text = url.searchParams.get("text") || "";
        const voice = url.searchParams.get("voice") || undefined;
        return handleTtsRequest(text, voice);
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { text?: string; voice?: string };
          return handleTtsRequest(body.text || "", body.voice || undefined);
        } catch {
          return Response.json({ error: "invalid_json" }, { status: 400 });
        }
      },
    },
  },
});

// src/lib/edgeCrypto.ts
/**
 * Zero-dependency Web Crypto Utilities for Cloudflare Edge
 * Supports PBKDF2 password hashing and RFC 6238 TOTP (Google Authenticator)
 */

// --------------------------------------------------------------------------
// 1. PBKDF2 Password Hashing (SHA-256, 100,000 iterations, 16-byte salt)
// --------------------------------------------------------------------------

function bufToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBuf(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);

  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );

  const saltHex = bufToHex(salt.buffer);
  const hashHex = bufToHex(derivedBits);
  return `pbkdf2:100000:${saltHex}:${hashHex}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  if (!storedHash || !storedHash.startsWith("pbkdf2:")) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 4) return false;

  const iterations = parseInt(parts[1], 10);
  const salt = hexToBuf(parts[2]);
  const expectedHashHex = parts[3];

  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );

  const actualHashHex = bufToHex(derivedBits);
  return actualHashHex === expectedHashHex;
}

// --------------------------------------------------------------------------
// 2. Base32 (RFC 4648) Encoding & Decoding for TOTP
// --------------------------------------------------------------------------

const B32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(bytes: Uint8Array): string {
  let result = "";
  let bits = 0;
  let value = 0;

  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      result += B32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    result += B32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return result;
}

export function base32Decode(str: string): Uint8Array {
  const clean = str.toUpperCase().replace(/[^A-Z2-7]/g, "");
  const bytes: number[] = [];
  let bits = 0;
  let value = 0;

  for (let i = 0; i < clean.length; i++) {
    const idx = B32_ALPHABET.indexOf(clean[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }

  return new Uint8Array(bytes);
}

// --------------------------------------------------------------------------
// 3. RFC 6238 TOTP (Time-based One-Time Password / Google Authenticator)
// --------------------------------------------------------------------------

export function generateTotpSecret(bytesLen = 20): string {
  const bytes = new Uint8Array(bytesLen);
  crypto.getRandomValues(bytes);
  return base32Encode(bytes);
}

export function getTotpAuthUri(secret: string, email: string, issuer = "Quran Explore Pro"): string {
  const encodedIssuer = encodeURIComponent(issuer);
  const encodedAccount = encodeURIComponent(email);
  return `otpauth://totp/${encodedIssuer}:${encodedAccount}?secret=${secret}&issuer=${encodedIssuer}&algorithm=SHA1&digits=6&period=30`;
}

async function computeHotp(secretBytes: Uint8Array, counter: number): Promise<string> {
  const counterBuffer = new ArrayBuffer(8);
  const counterView = new DataView(counterBuffer);
  // Big-endian 64-bit integer
  counterView.setBigUint64(0, BigInt(counter));

  const key = await crypto.subtle.importKey(
    "raw",
    secretBytes,
    { name: "HMAC", hash: "SHA-1" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", key, counterBuffer);
  const hmac = new Uint8Array(signature);

  // Dynamic truncation (RFC 4226)
  const offset = hmac[hmac.length - 1] & 0x0f;
  const codeInt =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const otp = codeInt % 1000000;
  return otp.toString().padStart(6, "0");
}

export async function generateTotp(secret: string, timestampMs = Date.now()): Promise<string> {
  const secretBytes = base32Decode(secret);
  const counter = Math.floor(timestampMs / 1000 / 30);
  return computeHotp(secretBytes, counter);
}

export async function verifyTotp(
  token: string,
  secret: string,
  window = 1,
  timestampMs = Date.now()
): Promise<boolean> {
  const cleanToken = token.trim().replace(/\s+/g, "");
  if (cleanToken.length !== 6) return false;

  const secretBytes = base32Decode(secret);
  if (secretBytes.length === 0) return false;

  const currentStep = Math.floor(timestampMs / 1000 / 30);

  // Check +/- window (usually 1 step = +/- 30 seconds for clock skew)
  for (let offset = -window; offset <= window; offset++) {
    const candidateCounter = currentStep + offset;
    const computed = await computeHotp(secretBytes, candidateCounter);
    if (computed === cleanToken) {
      return true;
    }
  }

  return false;
}

export function generateRandomToken(length = 32): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bufToHex(bytes.buffer);
}

/**
 * Generate 10 secure, human-readable 8-character backup recovery codes
 * Example: 7K9B-2M4P, Q8X3-5H9J
 */
export function generateBackupCodes(count = 10): string[] {
  const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // Unambiguous characters
  const codes: string[] = [];
  const array = new Uint8Array(8 * count);
  crypto.getRandomValues(array);
  for (let i = 0; i < count; i++) {
    let code = "";
    for (let j = 0; j < 8; j++) {
      code += chars[array[i * 8 + j] % chars.length];
      if (j === 3) code += "-";
    }
    codes.push(code);
  }
  return codes;
}


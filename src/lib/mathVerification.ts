export interface MathChallenge {
  num1: number;
  num2: number;
  operator: "+" | "-";
  answer: number;
}

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const ARABIC_INDIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

const NUMBER_WORD_MAP: Record<string, number> = {
  // Bengali words (0..18, including common spelling variants)
  "শূন্য": 0,
  "শুন্য": 0,
  "সূন্য": 0,
  "এক": 1,
  "দুই": 2,
  "দু": 2,
  "তিন": 3,
  "চার": 4,
  "পাঁচ": 5,
  "পাচ": 5,
  "ছয়": 6,
  "ছয়": 6,
  "সাত": 7,
  "আট": 8,
  "নয়": 9,
  "নয়": 9,
  "দশ": 10,
  "এগারো": 11,
  "এগার": 11,
  "বারো": 12,
  "বার": 12,
  "তেরো": 13,
  "তের": 13,
  "চৌদ্দ": 14,
  "চোদ্দ": 14,
  "পনেরো": 15,
  "পনের": 15,
  "ষোলো": 16,
  "ষোল": 16,
  "সতেরো": 17,
  "সতের": 17,
  "আঠারো": 18,
  "আঠার": 18,
  // English words (0..18)
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
};

/**
 * Generates a single-digit (1..9) addition or subtraction human verification challenge
 * whose answer always stays strictly within 0..9.
 */
export function generateMathChallenge(): MathChallenge {
  const operator: "+" | "-" = Math.random() < 0.5 ? "+" : "-";
  if (operator === "+") {
    const answer = Math.floor(Math.random() * 8) + 2; // 2..9
    const num1 = Math.floor(Math.random() * (answer - 1)) + 1; // 1..(answer - 1)
    const num2 = answer - num1; // 1..(answer - 1)
    return { num1, num2, operator, answer };
  }

  const num1 = Math.floor(Math.random() * 9) + 1; // 1..9
  const num2 = Math.floor(Math.random() * num1) + 1; // 1..num1 (1..9)
  return { num1, num2, operator, answer: num1 - num2 }; // 0..8
}

/** Converts Bengali and Arabic-Indic digits into ASCII digits. */
export function toEnDigits(input: string): string {
  let normalized = input.normalize("NFC");
  for (let i = 0; i < 10; i++) {
    const bnDigit = BENGALI_DIGITS[i];
    const arDigit = ARABIC_INDIC_DIGITS[i];
    if (bnDigit) normalized = normalized.replaceAll(bnDigit, String(i));
    if (arDigit) normalized = normalized.replaceAll(arDigit, String(i));
  }
  return normalized;
}

/**
 * Parses a human verification answer written in English digits, Bengali digits (০-৯),
 * Bengali number words (শূন্য..আঠারো), or English number words (zero..eighteen).
 */
export function parseMathVerificationAnswer(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const asciiDigits = toEnDigits(trimmed).replace(/\s+/g, "");
  if (/^\d+$/.test(asciiDigits)) {
    const parsed = Number.parseInt(asciiDigits, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }

  const normalizedWord = trimmed.normalize("NFC").toLowerCase().replace(/\s+/g, "");
  const matched = NUMBER_WORD_MAP[normalizedWord];
  return typeof matched === "number" ? matched : null;
}

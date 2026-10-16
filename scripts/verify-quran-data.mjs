import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const surahsDir = path.resolve(__dirname, '..', 'public', 'data', 'quran', 'surahs');

const files = fs.readdirSync(surahsDir)
  .filter(f => f.endsWith('.json'))
  .sort((a, b) => parseInt(a) - parseInt(b));

let issues = [];
let totalWords = 0;
let totalAyahs = 0;

for (const file of files) {
  const surahId = parseInt(file);
  const data = JSON.parse(fs.readFileSync(path.join(surahsDir, file), 'utf-8'));
  const ayahs = data.ayahs || data;

  for (const a of ayahs) {
    totalAyahs++;
    if (!a.words || a.words.length === 0) {
      issues.push({ surah: surahId, ayah: a.ayah, error: 'No words array' });
      continue;
    }

    for (let i = 0; i < a.words.length; i++) {
      totalWords++;
      const w = a.words[i];
      if (w.position !== i + 1) {
        issues.push({
          surah: surahId,
          ayah: a.ayah,
          error: 'Position mismatch: index ' + i + ' has position ' + w.position
        });
      }
      if (!w.text_uthmani || !w.text_uthmani.trim()) {
        issues.push({
          surah: surahId,
          ayah: a.ayah,
          error: 'Empty text_uthmani at word ' + w.position
        });
      }
      if (w.grammar_bn === 'মার্কার' && i !== a.words.length - 1) {
        issues.push({
          surah: surahId,
          ayah: a.ayah,
          error: 'Marker at position ' + w.position + ' but total words is ' + a.words.length
        });
      }
    }
  }
}

console.log('Surahs checked:', files.length);
console.log('Total Ayahs checked:', totalAyahs);
console.log('Total Words checked:', totalWords);
console.log('Total Issues found:', issues.length);
if (issues.length > 0) {
  console.log('First 10 issues:', issues.slice(0, 10));
}

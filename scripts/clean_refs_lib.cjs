function cleanReferences(text) {
  if (typeof text !== 'string') return text;

  let cleaned = text;

  // 1. Punctuation before reference, e.g. "জারি করেছে। [5]" -> "জারি করেছে।"
  cleaned = cleaned.replace(/([।\.\?!;])\s*\[[০-৯0-9\s,、\-–]+\]/g, '$1');

  // 2. Closing quote before reference followed by punctuation, e.g. "না’ [৪,৫]।" -> "না’।", "না’ [৪,৫]。" -> "না’।", "হবে না’ [৪,৫]।’" -> "হবে না’।"
  cleaned = cleaned.replace(/([’"'\)])\s*\[[০-৯0-9\s,、\-–]+\]\s*[。।]’?/g, '$1।');
  cleaned = cleaned.replace(/([’"'\)])\s*\[[০-৯0-9\s,、\-–]+\]\s*(\.)/g, '$1.');

  // 3. Reference followed by punctuation and closing quote, e.g. " [৪,৫]।’" -> "’।", " [৪,৫]’। " -> "’। "
  cleaned = cleaned.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*[。।]\s*([’"'\)])/g, '।$1');

  // 4. Reference followed by punctuation: " [৪,৫]。" -> "।", " [৪,৫]। " -> "। ", " [৪];" -> ";", " [৪]:" -> ":"
  cleaned = cleaned.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*[。।]/g, '।');
  cleaned = cleaned.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*([:;\?!,\.])/g, '$1');

  // 5. Reference followed by quote: " [৪,৫]’" -> "’"
  cleaned = cleaned.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*([’"'\)])/g, '$1');

  // 6. Reference at the end of string or before HTML tag
  // If preceded by punctuation, just remove; if not, add appropriate period/dari
  cleaned = cleaned.replace(/([।\.\?!;’"'\)])\s*\[[০-৯0-9\s,、\-–]+\](?=\s*$|\s*<)/g, '$1');
  // If Bengali text (contains Bengali characters) and no punctuation, add '।'
  cleaned = cleaned.replace(/([^\s।\.\?!;’"'\)])\s*\[[০-৯0-9\s,、\-–]+\](?=\s*$|\s*<)/g, (match, p1) => {
    return /[\u0980-\u09FF]/.test(p1) ? `${p1}।` : `${p1}.`;
  });

  // 7. Any remaining stray reference "[৪,৫]"
  cleaned = cleaned.replace(/\s*\[[০-৯0-9\s,、\-–]+\]/g, '');

  // 8. Replace fullwidth dot '。' with Bengali dari '।'
  cleaned = cleaned.replace(/。/g, '।');

  // 9. Clean duplicate daris if any: "।।", "। ।"
  cleaned = cleaned.replace(/।\s*।/g, '।');
  cleaned = cleaned.replace(/[ \t]+।/g, '।');

  return cleaned.trimEnd();
}

module.exports = { cleanReferences };

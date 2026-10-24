function cleanArticleText(text) {
  if (typeof text !== 'string') return text;
  let s = text;

  // 1. Remove styled spans containing references e.g. <span style="color:#2980b9;">[৪]</span>
  s = s.replace(/<span[^>]*>\s*\[[০-৯0-9\s,、\-–]+\]\s*<\/span>\s*([。।])/g, '$1');
  s = s.replace(/<span[^>]*>\s*\[[০-৯0-9\s,、\-–]+\]\s*<\/span>/g, '');

  // 2. Bold references e.g. **[১]**, **[২]**
  s = s.replace(/\*\*\[[০-৯0-9\s,、\-–]+\]\*\*\s*([。।])/g, '$1');
  s = s.replace(/\*\*\[[০-৯0-9\s,、\-–]+\]\*\*/g, '');

  // 3. Footnote lists: <span>[১] -> <span>১.
  s = s.replace(/<span>\s*\[([০-৯0-9]+)\]\s*/g, '<span>$1. ');
  s = s.replace(/(?<=\n|>|\s)\s*\[([০-৯0-9]+)\]\s*(?=সূরা|আবু|[A-Za-z\u0980-\u09FF])/g, '$1. ');

  // 4. In-body footnote citation numbers like [৪,৫], [১,৪], [৪], [১], [২], [5]
  // Preceded by closing quote/paren: "না’ [৪,৫]।" -> "না’।", "না) [৪,৫]।" -> "না)।"
  s = s.replace(/([’"'\)])\s*\[[০-৯0-9\s,、\-–]+\]\s*[。।]’?/g, '$1।');
  s = s.replace(/([’"'\)])\s*\[[০-৯0-9\s,、\-–]+\]\s*(\.)/g, '$1.');

  // Followed by punctuation: " [৪,৫]。" -> "।", " [৪,৫]। " -> "। "
  s = s.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*[。।]/g, '।');
  s = s.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*([:;\?!,\.])/g, '$1');
  s = s.replace(/\s*\[[০-৯0-9\s,、\-–]+\]\s*([’"'\)])/g, '$1');

  // Preceded by punctuation: "। [5]" -> "।"
  s = s.replace(/([।\.\?!;])\s*\[[০-৯0-9\s,、\-–]+\]/g, '$1');

  // End of string or before HTML tag
  s = s.replace(/([।\.\?!;’"'\)])\s*\[[০-৯0-9\s,、\-–]+\](?=\s*$|\s*<)/g, '$1');
  s = s.replace(/([^\s।\.\?!;’"'\)])\s*\[[০-৯0-9\s,、\-–]+\](?=\s*$|\s*<)/g, (match, p1) => {
    return /[\u0980-\u09FF]/.test(p1) ? `${p1}।` : `${p1}.`;
  });

  // Any remaining footnote references
  s = s.replace(/\s*\[[০-৯0-9\s,、\-–]+\]/g, '');

  // 5. Convert blockquote Quran verse references from [৪:৮২] to standard (৪:৮২)
  s = s.replace(/\[([০-৯0-9]+:[০-৯0-9\-–]+)\]/g, '($1)');

  // 6. Clean up Chinese fullwidth dot '。' to Bengali dari '।'
  s = s.replace(/。/g, '।');

  // 7. Clean duplicate daris and space before dari
  s = s.replace(/।\s*।/g, '।');
  s = s.replace(/[ \t]+।/g, '।');

  return s;
}

module.exports = { cleanArticleText };

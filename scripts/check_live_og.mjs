async function fetchMeta(url) {
  console.log('Fetching:', url);
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
    }
  });
  console.log('HTTP Status:', res.status);
  const text = await res.text();
  console.log('HTML Length:', text.length);

  const titleMatch = text.match(/<title>([^<]*)<\/title>/i);
  console.log('<title>:', titleMatch ? titleMatch[1] : 'NOT FOUND');

  const metaMatches = text.matchAll(/<meta\s+([^>]+)>/gi);
  for (const m of metaMatches) {
    const tag = m[0];
    if (tag.includes('og:') || tag.includes('twitter:') || tag.includes('canonical')) {
      console.log('  ', tag);
    }
  }

  const linkMatches = text.matchAll(/<link\s+([^>]+)>/gi);
  for (const m of linkMatches) {
    const tag = m[0];
    if (tag.includes('canonical')) {
      console.log('  ', tag);
    }
  }
}

const targetSlugs = process.argv.slice(2).length > 0
  ? process.argv.slice(2)
  : [
      'truly-understand-the-quran',
      'who-is-allah-and-what-does-the-quran-mean-by-rabb',
      'salatul-wusta-do-we-merely-perform-prayer-or-stand-for-allah'
    ];

(async () => {
  for (const slug of targetSlugs) {
    const url = slug.startsWith('http') ? slug : `https://wooniche.com/articles/${slug}`;
    await fetchMeta(url);
    console.log('\n----------------------------------------\n');
  }
})().catch(console.error);

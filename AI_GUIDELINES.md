# quraan.bd — AI Publishing & Development Guidelines

## Article Permalink & SEO Slug Rule
> **Article Slug Rule**: Whenever generating or publishing a new article for quraan.bd, always create a short, clean, 3-to-5 word English SEO slug (max 50 chars) containing only the primary keywords and Surah/Ayah numbers if applicable (e.g., `surah-yunus-10-94-revelation`, `nafs-self-development-quran`). Never use long sentences or filler words in URLs, and never alter existing article slugs.

### Implementation Guardrails
- Always use `cleanEnglishSlug` / `generateEnglishSlug` from [src/lib/slugHelper.ts](src/lib/slugHelper.ts) for new article slugs.
- Keep slugs strictly to lowercase letters (`a-z`), numbers (`0-9`), and hyphens (`-`), containing **3 to 5 core keywords** under **50 characters**, with English filler/stop words (`the`, `is`, `of`, `and`, `in`, `a`, `what`, `does`, `say`, `beyond`, `analysis`, `perspective`, etc.) stripped out.
- Never alter, normalize, or regenerate slugs of already published articles in D1 or Supabase.

-- ==============================================================================
-- Migration: Insert Rich Text Article: rivers-of-paradise-khamr-and-sharab-quranic-metaphor-semantics
-- Author: আলম এম. (38aa28c8-3535-4a1b-ba06-3d1e2792a9c1)
-- Categories: কুরআনিক (9397b0e6-f196-47a1-80bd-fdfc98f82015), গবেষণা (e5a19d08-41fb-489d-905e-88c9f52a71b2)
-- ==============================================================================

INSERT INTO public.articles (
  id,
  slug,
  title_bn,
  title_en,
  excerpt_bn,
  excerpt_en,
  content_bn,
  content_en,
  published,
  published_at,
  created_at,
  updated_at,
  author_id,
  category_id,
  tags
) VALUES (
  '8c9d0e12-7f8a-4b9c-92d3-4e5f6a7b8c9d',
  'rivers-of-paradise-khamr-and-sharab-quranic-metaphor-semantics',
  $$জান্নাতের নহর, খামর ও শরাব: কুরআনের ভাষায় রূপক ও শব্দার্থের অনুসন্ধান$$,
  $$Rivers of Paradise, Khamr, and Sharab: Exploring Metaphor and Semantics in Quranic Language$$,
  $$কুরআনের জান্নাতের বর্ণনা, সূরা মুহাম্মদ ৪৭:১৫-এর ৪টি নহর (পানি, দুধ, খামর, মধু), এবং ‘মাছাল’, ‘খামর’, ‘শরাব’ ও ‘মাগফিরাত’ শব্দের মূলধাতুভিত্তিক গভীর ভাষাতাত্ত্বিক বিশ্লেষণ। আলম এম.-এর বিশেষ গবেষণামূলক নিবন্ধ।$$,
  NULL,
  true,
  '2026-09-30T17:35:00.000Z',
  '2026-09-30T17:35:00.000Z',
  '2026-09-30T17:35:00.000Z',
  '38aa28c8-3535-4a1b-ba06-3d1e2792a9c1',
  '9397b0e6-f196-47a1-80bd-fdfc98f82015',
  ARRAY['কুরআনিক', 'গবেষণা', 'জান্নাত', 'খামর', 'শরাব', 'মাগফিরাত', 'ভাষাতত্ত্ব', 'শব্দার্থ', 'আলম এম.']
)
ON CONFLICT (slug) DO UPDATE SET
  title_bn = EXCLUDED.title_bn,
  title_en = EXCLUDED.title_en,
  excerpt_bn = EXCLUDED.excerpt_bn,
  excerpt_en = EXCLUDED.excerpt_en,
  content_bn = EXCLUDED.content_bn,
  content_en = EXCLUDED.content_en,
  published = EXCLUDED.published,
  published_at = EXCLUDED.published_at,
  updated_at = EXCLUDED.updated_at,
  author_id = EXCLUDED.author_id,
  category_id = EXCLUDED.category_id,
  tags = EXCLUDED.tags;

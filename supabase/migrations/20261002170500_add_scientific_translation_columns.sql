-- Add scientific translation columns to quran_verses table if they do not exist
ALTER TABLE public.quran_verses 
ADD COLUMN IF NOT EXISTS scientific_translation_bn text;

ALTER TABLE public.quran_verses 
ADD COLUMN IF NOT EXISTS scientific_translation_en text;

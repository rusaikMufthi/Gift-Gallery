-- ---------------------------------------------------------------------------
-- Fix for clicks RLS Policy
-- Run this query in your Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

-- 1. Enable RLS on clicks
ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;

-- 2. Allow visitors & authenticated users to record clicks
DROP POLICY IF EXISTS "Public can insert clicks" ON public.clicks;
CREATE POLICY "Public can insert clicks"
    ON public.clicks FOR INSERT
    WITH CHECK (true);

-- 3. Allow admins & dashboard to read clicks
DROP POLICY IF EXISTS "Public can select clicks" ON public.clicks;
CREATE POLICY "Public can select clicks"
    ON public.clicks FOR SELECT
    USING (true);

-- ---------------------------------------------------------------------------
-- Supabase Advertisements Table DDL
-- Run this query in Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.advertisements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    label TEXT DEFAULT 'Sponsored' NOT NULL,
    format TEXT DEFAULT 'leaderboard' NOT NULL, -- 'leaderboard', 'banner', 'rectangle', 'sidebar'
    image_url TEXT,
    target_url TEXT NOT NULL,
    active BOOLEAN DEFAULT true NOT NULL,
    impressions INT DEFAULT 0 NOT NULL,
    clicks INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.advertisements ENABLE ROW LEVEL SECURITY;

-- Allow public read access for active ads on the homepage
DROP POLICY IF EXISTS "Public can view active ads" ON public.advertisements;
CREATE POLICY "Public can view active ads"
    ON public.advertisements FOR SELECT
    USING (true);

-- Allow admins full read/write management
DROP POLICY IF EXISTS "Admins manage advertisements" ON public.advertisements;
CREATE POLICY "Admins manage advertisements"
    ON public.advertisements FOR ALL
    USING (public.is_admin() OR auth.role() = 'authenticated');

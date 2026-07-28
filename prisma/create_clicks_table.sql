-- ---------------------------------------------------------------------------
-- Supabase Clicks Table Creation & RLS Policies Script
-- Run this query in your Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

-- 1. Create public.clicks table if it doesn't exist yet
CREATE TABLE IF NOT EXISTS public.clicks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id TEXT NOT NULL,
    merchant_slug TEXT,
    source TEXT DEFAULT 'product',
    referrer TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;

-- 3. Allow public & logged-in users to record outbound clicks
DROP POLICY IF EXISTS "Public can insert clicks" ON public.clicks;
CREATE POLICY "Public can insert clicks"
    ON public.clicks FOR INSERT
    WITH CHECK (true);

-- 4. Allow reading click data for Admin Overview & Analytics
DROP POLICY IF EXISTS "Public can select clicks" ON public.clicks;
CREATE POLICY "Public can select clicks"
    ON public.clicks FOR SELECT
    USING (true);

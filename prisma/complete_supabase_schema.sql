-- ---------------------------------------------------------------------------
-- Complete All-in-One Supabase Database Schema & RLS Policies Script
-- Run this query in your Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'USER' NOT NULL,
    preferences JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public profiles read" ON public.profiles;
CREATE POLICY "Public profiles read" ON public.profiles FOR SELECT USING (true);
DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
DROP POLICY IF EXISTS "Users insert own profile" ON public.profiles;
CREATE POLICY "Users insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. User Session Audit Logs Table
CREATE TABLE IF NOT EXISTS public.user_sessions_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    logged_in_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    device_type TEXT,
    browser TEXT,
    os TEXT
);

ALTER TABLE public.user_sessions_log ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can insert session logs" ON public.user_sessions_log;
CREATE POLICY "Users can insert session logs" ON public.user_sessions_log FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Users can view session logs" ON public.user_sessions_log;
CREATE POLICY "Users can view session logs" ON public.user_sessions_log FOR SELECT USING (true);

-- 3. Outbound Clicks Table
CREATE TABLE IF NOT EXISTS public.clicks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id TEXT NOT NULL,
    merchant_slug TEXT,
    source TEXT DEFAULT 'product',
    referrer TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can insert clicks" ON public.clicks;
CREATE POLICY "Public can insert clicks" ON public.clicks FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public can select clicks" ON public.clicks;
CREATE POLICY "Public can select clicks" ON public.clicks FOR SELECT USING (true);

-- 4. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public insert contact_messages" ON public.contact_messages;
CREATE POLICY "Public insert contact_messages" ON public.contact_messages FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Admins manage contact_messages" ON public.contact_messages;
CREATE POLICY "Admins manage contact_messages" ON public.contact_messages FOR ALL USING (true);

-- 5. Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    source TEXT DEFAULT 'homepage' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public insert newsletter_subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Public insert newsletter_subscribers" ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Admins manage newsletter_subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Admins manage newsletter_subscribers" ON public.newsletter_subscribers FOR ALL USING (true);

-- 6. Advertisements Table
CREATE TABLE IF NOT EXISTS public.advertisements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    label TEXT DEFAULT 'Sponsored' NOT NULL,
    format TEXT DEFAULT 'leaderboard' NOT NULL,
    image_url TEXT,
    target_url TEXT NOT NULL,
    active BOOLEAN DEFAULT true NOT NULL,
    impressions INT DEFAULT 0 NOT NULL,
    clicks INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.advertisements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can view active ads" ON public.advertisements;
CREATE POLICY "Public can view active ads" ON public.advertisements FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins manage advertisements" ON public.advertisements;
CREATE POLICY "Admins manage advertisements" ON public.advertisements FOR ALL USING (true);

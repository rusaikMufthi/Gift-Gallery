-- ---------------------------------------------------------------------------
-- Fix for user_sessions_log RLS Policy
-- Run this query in your Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

-- 1. Enable RLS on user_sessions_log
ALTER TABLE public.user_sessions_log ENABLE ROW LEVEL SECURITY;

-- 2. Allow users to INSERT their own session logs upon login
DROP POLICY IF EXISTS "Users can insert their own session logs" ON public.user_sessions_log;
CREATE POLICY "Users can insert their own session logs"
    ON public.user_sessions_log FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 3. Allow users and admins to SELECT (read) session logs
DROP POLICY IF EXISTS "Users and admins can view session logs" ON public.user_sessions_log;
CREATE POLICY "Users and admins can view session logs"
    ON public.user_sessions_log FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin());

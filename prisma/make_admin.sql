-- ---------------------------------------------------------------------------
-- Promote a User to Admin in Supabase
-- Run this query in Supabase Dashboard -> SQL Editor -> New Query
-- ---------------------------------------------------------------------------

-- Replace 'your-email@example.com' with your actual account email address:
UPDATE public.profiles
SET role = 'ADMIN'::public.user_role
WHERE email = 'your-email@example.com';

-- Verify the update:
SELECT id, email, full_name, role FROM public.profiles WHERE role = 'ADMIN';

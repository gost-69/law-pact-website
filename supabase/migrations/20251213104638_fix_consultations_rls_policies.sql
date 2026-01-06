-- Fix RLS policies for consultations table to allow public form submissions
-- Schema Analysis: consultations table exists with status column
-- Integration Type: modificative - fixing RLS policies
-- Dependencies: existing consultations table

-- Drop existing policies that may be incorrectly configured
DROP POLICY IF EXISTS "Allow authenticated insert" ON public.consultations;
DROP POLICY IF EXISTS "Allow anon insert" ON public.consultations;
DROP POLICY IF EXISTS "Allow anonymous insert" ON public.consultations;

-- Create clear, working policies for public consultation submissions
-- Pattern 4 - Public Write Access for form submissions

-- Allow anyone (authenticated or anonymous) to insert consultation requests
CREATE POLICY "anyone_can_submit_consultations"
ON public.consultations
FOR INSERT
TO public
WITH CHECK (true);

-- Allow authenticated users to view their own consultations if email matches
CREATE POLICY "users_view_own_consultations"
ON public.consultations
FOR SELECT
TO authenticated
USING (email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- Allow public (anonymous) users to view all consultations (optional - remove if not needed)
-- You can remove this if you don't want public visibility
CREATE POLICY "public_view_consultations"
ON public.consultations
FOR SELECT
TO public
USING (true);
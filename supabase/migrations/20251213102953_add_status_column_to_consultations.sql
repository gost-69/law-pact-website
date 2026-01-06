-- Add status column to consultations table with default value 'pending'
ALTER TABLE public.consultations
ADD COLUMN status TEXT DEFAULT 'pending';

-- Add comment to describe the column
COMMENT ON COLUMN public.consultations.status IS 'Status of the consultation request (pending, contacted, completed, etc.)';
-- Migration 00003: Create CVs
-- Creates the cvs table and unique index for primary CV per user.

CREATE TABLE public.cvs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_type text NOT NULL CHECK (file_type IN ('application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain')),
  file_size integer NOT NULL CHECK (file_size > 0 AND file_size <= 10485760), -- 10MB
  raw_text text,
  parsed_data jsonb,
  status cv_status DEFAULT 'uploading',
  is_primary boolean DEFAULT false,
  error_message text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE UNIQUE INDEX idx_cvs_user_primary ON public.cvs(user_id) WHERE is_primary = true;
CREATE INDEX idx_cvs_user_id ON public.cvs(user_id);

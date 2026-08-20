-- Migration 00005: Create Job Preferences
-- Creates the job_preferences table.

CREATE TABLE public.job_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  preferred_titles text[] DEFAULT '{}',
  preferred_locations text[] DEFAULT '{}',
  remote_preference remote_type,
  salary_min integer,
  salary_max integer,
  salary_currency text DEFAULT 'USD',
  employment_types employment_type[] DEFAULT '{}',
  experience_level experience_level,
  willing_to_relocate boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

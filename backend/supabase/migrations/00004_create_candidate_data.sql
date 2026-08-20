-- Migration 00004: Create Candidate Data
-- Creates candidate_skills, candidate_experience, and candidate_education tables.

CREATE TABLE public.candidate_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  skill_category text,
  proficiency proficiency_level DEFAULT 'intermediate',
  years_experience integer DEFAULT 0,
  verified boolean DEFAULT false,
  source text DEFAULT 'cv_parsed',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, skill_name)
);

CREATE TABLE public.candidate_experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_title text NOT NULL,
  company text,
  location text,
  description text,
  start_date date,
  end_date date,
  is_current boolean DEFAULT false,
  duration_months integer,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE public.candidate_education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  institution text NOT NULL,
  degree text,
  field_of_study text,
  start_date date,
  end_date date,
  grade text,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

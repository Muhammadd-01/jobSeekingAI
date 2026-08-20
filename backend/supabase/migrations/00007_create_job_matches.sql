-- Migration 00007: Create Job Matches
-- Creates the job_matches table.

CREATE TABLE public.job_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  overall_score float NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
  skills_score float DEFAULT 0,
  experience_score float DEFAULT 0,
  education_score float DEFAULT 0,
  location_score float DEFAULT 0,
  role_score float DEFAULT 0,
  matching_skills text[] DEFAULT '{}',
  missing_skills text[] DEFAULT '{}',
  match_reasons text[] DEFAULT '{}',
  model_version text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, job_id)
);

CREATE INDEX idx_job_matches_user_id ON public.job_matches(user_id);
CREATE INDEX idx_job_matches_job_id ON public.job_matches(job_id);
CREATE INDEX idx_job_matches_overall_score_desc ON public.job_matches(overall_score DESC);

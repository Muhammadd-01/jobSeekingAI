-- Migration 00006: Create Jobs
-- Creates the jobs and job_skills tables.

CREATE TABLE public.jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL,
  external_job_id text,
  title text NOT NULL,
  company text,
  description text,
  location text,
  remote_type remote_type,
  salary_min integer,
  salary_max integer,
  salary_currency text,
  employment_type employment_type,
  experience_level experience_level,
  url text,
  application_url text,
  raw_data jsonb,
  posted_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(source, external_job_id)
);

CREATE INDEX idx_jobs_title ON public.jobs(title);
CREATE INDEX idx_jobs_company ON public.jobs(company);
CREATE INDEX idx_jobs_location ON public.jobs(location);
CREATE INDEX idx_jobs_posted_at ON public.jobs(posted_at);

-- Full text search index on title and description (simplified for compatibility)
CREATE INDEX idx_jobs_fts ON public.jobs USING gin (to_tsvector('english', title || ' ' || coalesce(description, '')));

CREATE TABLE public.job_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  is_required boolean DEFAULT true,
  min_years integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(job_id, skill_name)
);

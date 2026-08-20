-- Migration 00008: Create Applications
-- Creates applications, application_answers, and application_events tables.

CREATE TABLE public.applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  cv_id uuid REFERENCES public.cvs(id),
  match_id uuid REFERENCES public.job_matches(id),
  status application_status DEFAULT 'discovered',
  match_score float,
  cover_letter text,
  application_answers jsonb,
  rejection_reason text,
  notes text,
  submitted_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, job_id)
);

CREATE TABLE public.application_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  question text NOT NULL,
  question_category text,
  answer text,
  answer_source text DEFAULT 'auto_generated',
  requires_user_input boolean DEFAULT false,
  user_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.application_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  from_status application_status,
  to_status application_status NOT NULL,
  event_type text NOT NULL,
  notes text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_applications_application_id ON public.applications(id);
CREATE INDEX idx_applications_user_id ON public.applications(user_id);
CREATE INDEX idx_applications_status ON public.applications(status);

CREATE INDEX idx_application_events_application_id ON public.application_events(application_id);
CREATE INDEX idx_application_events_user_id ON public.application_events(user_id);
CREATE INDEX idx_application_events_status ON public.application_events(to_status);

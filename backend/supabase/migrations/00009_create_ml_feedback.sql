-- Migration 00009: Create ML Feedback
-- Creates user_feedback and ml_predictions tables.

CREATE TABLE public.user_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  match_id uuid REFERENCES public.job_matches(id),
  feedback_type feedback_type NOT NULL,
  previous_score float,
  reason text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.ml_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  model_name text NOT NULL,
  model_version text NOT NULL,
  prediction_score float NOT NULL,
  feature_vector jsonb,
  explanation jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_user_feedback_user_id ON public.user_feedback(user_id);
CREATE INDEX idx_user_feedback_job_id ON public.user_feedback(job_id);

CREATE INDEX idx_ml_predictions_user_id ON public.ml_predictions(user_id);
CREATE INDEX idx_ml_predictions_job_id ON public.ml_predictions(job_id);

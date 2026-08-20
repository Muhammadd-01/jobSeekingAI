// ============================================================
// Database type definitions generated from Supabase schema
// These types ensure type-safe database queries throughout the app
// ============================================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Enum types matching PostgreSQL enums
export type CvStatus =
  | 'uploading'
  | 'processing'
  | 'extracting'
  | 'analyzing'
  | 'parsed'
  | 'verified'
  | 'error';

export type ApplicationStatus =
  | 'discovered'
  | 'matched'
  | 'proposal_ready'
  | 'pending_review'
  | 'approved'
  | 'submitted'
  | 'rejected'
  | 'interview'
  | 'offer'
  | 'withdrawn'
  | 'failed';

export type RemoteType = 'remote' | 'hybrid' | 'onsite';

export type EmploymentType =
  | 'full_time'
  | 'part_time'
  | 'contract'
  | 'internship'
  | 'freelance';

export type ExperienceLevel =
  | 'entry'
  | 'mid'
  | 'senior'
  | 'lead'
  | 'executive';

export type ProficiencyLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

export type FeedbackType =
  | 'accepted'
  | 'rejected'
  | 'skipped'
  | 'irrelevant'
  | 'applied'
  | 'interview'
  | 'offer';

export type NotificationType =
  | 'match'
  | 'application'
  | 'interview'
  | 'system'
  | 'feedback';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          phone: string | null;
          location: string | null;
          avatar_url: string | null;
          linkedin_url: string | null;
          github_url: string | null;
          portfolio_url: string | null;
          bio: string | null;
          languages: Json;
          profile_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          location?: string | null;
          avatar_url?: string | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          portfolio_url?: string | null;
          bio?: string | null;
          languages?: Json;
          profile_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          location?: string | null;
          avatar_url?: string | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          portfolio_url?: string | null;
          bio?: string | null;
          languages?: Json;
          profile_verified?: boolean;
          updated_at?: string;
        };
      };
      cvs: {
        Row: {
          id: string;
          user_id: string;
          file_name: string;
          file_path: string;
          file_type: string;
          file_size: number;
          raw_text: string | null;
          parsed_data: Json;
          status: CvStatus;
          is_primary: boolean;
          error_message: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          file_name: string;
          file_path: string;
          file_type: string;
          file_size: number;
          raw_text?: string | null;
          parsed_data?: Json;
          status?: CvStatus;
          is_primary?: boolean;
          error_message?: string | null;
        };
        Update: {
          raw_text?: string | null;
          parsed_data?: Json;
          status?: CvStatus;
          is_primary?: boolean;
          error_message?: string | null;
          updated_at?: string;
        };
      };
      candidate_skills: {
        Row: {
          id: string;
          user_id: string;
          skill_name: string;
          skill_category: string | null;
          proficiency: ProficiencyLevel;
          years_experience: number;
          verified: boolean;
          source: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          skill_name: string;
          skill_category?: string | null;
          proficiency?: ProficiencyLevel;
          years_experience?: number;
          verified?: boolean;
          source?: string;
        };
        Update: {
          skill_name?: string;
          skill_category?: string | null;
          proficiency?: ProficiencyLevel;
          years_experience?: number;
          verified?: boolean;
          source?: string;
        };
      };
      candidate_experience: {
        Row: {
          id: string;
          user_id: string;
          job_title: string;
          company: string | null;
          location: string | null;
          description: string | null;
          start_date: string | null;
          end_date: string | null;
          is_current: boolean;
          duration_months: number | null;
          verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          job_title: string;
          company?: string | null;
          location?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          is_current?: boolean;
          duration_months?: number | null;
          verified?: boolean;
        };
        Update: {
          job_title?: string;
          company?: string | null;
          location?: string | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          is_current?: boolean;
          duration_months?: number | null;
          verified?: boolean;
          updated_at?: string;
        };
      };
      candidate_education: {
        Row: {
          id: string;
          user_id: string;
          institution: string;
          degree: string | null;
          field_of_study: string | null;
          start_date: string | null;
          end_date: string | null;
          grade: string | null;
          verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          institution: string;
          degree?: string | null;
          field_of_study?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          grade?: string | null;
          verified?: boolean;
        };
        Update: {
          institution?: string;
          degree?: string | null;
          field_of_study?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          grade?: string | null;
          verified?: boolean;
        };
      };
      job_preferences: {
        Row: {
          id: string;
          user_id: string;
          preferred_titles: string[];
          preferred_locations: string[];
          remote_preference: RemoteType | null;
          salary_min: number | null;
          salary_max: number | null;
          salary_currency: string;
          employment_types: EmploymentType[];
          experience_level: ExperienceLevel | null;
          willing_to_relocate: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          preferred_titles?: string[];
          preferred_locations?: string[];
          remote_preference?: RemoteType | null;
          salary_min?: number | null;
          salary_max?: number | null;
          salary_currency?: string;
          employment_types?: EmploymentType[];
          experience_level?: ExperienceLevel | null;
          willing_to_relocate?: boolean;
        };
        Update: {
          preferred_titles?: string[];
          preferred_locations?: string[];
          remote_preference?: RemoteType | null;
          salary_min?: number | null;
          salary_max?: number | null;
          salary_currency?: string;
          employment_types?: EmploymentType[];
          experience_level?: ExperienceLevel | null;
          willing_to_relocate?: boolean;
          updated_at?: string;
        };
      };
      jobs: {
        Row: {
          id: string;
          source: string;
          external_job_id: string | null;
          title: string;
          company: string | null;
          description: string | null;
          location: string | null;
          remote_type: RemoteType | null;
          salary_min: number | null;
          salary_max: number | null;
          salary_currency: string | null;
          employment_type: EmploymentType | null;
          experience_level: ExperienceLevel | null;
          url: string | null;
          application_url: string | null;
          raw_data: Json;
          posted_at: string | null;
          expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          source: string;
          external_job_id?: string | null;
          title: string;
          company?: string | null;
          description?: string | null;
          location?: string | null;
          remote_type?: RemoteType | null;
          salary_min?: number | null;
          salary_max?: number | null;
          salary_currency?: string | null;
          employment_type?: EmploymentType | null;
          experience_level?: ExperienceLevel | null;
          url?: string | null;
          application_url?: string | null;
          raw_data?: Json;
          posted_at?: string | null;
          expires_at?: string | null;
        };
        Update: {
          title?: string;
          company?: string | null;
          description?: string | null;
          location?: string | null;
          remote_type?: RemoteType | null;
          salary_min?: number | null;
          salary_max?: number | null;
          employment_type?: EmploymentType | null;
          experience_level?: ExperienceLevel | null;
          url?: string | null;
          application_url?: string | null;
          raw_data?: Json;
          updated_at?: string;
        };
      };
      job_matches: {
        Row: {
          id: string;
          user_id: string;
          job_id: string;
          overall_score: number;
          skills_score: number;
          experience_score: number;
          education_score: number;
          location_score: number;
          role_score: number;
          matching_skills: string[];
          missing_skills: string[];
          match_reasons: string[];
          model_version: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          job_id: string;
          overall_score: number;
          skills_score?: number;
          experience_score?: number;
          education_score?: number;
          location_score?: number;
          role_score?: number;
          matching_skills?: string[];
          missing_skills?: string[];
          match_reasons?: string[];
          model_version?: string | null;
        };
        Update: {
          overall_score?: number;
          skills_score?: number;
          experience_score?: number;
          education_score?: number;
          location_score?: number;
          role_score?: number;
          matching_skills?: string[];
          missing_skills?: string[];
          match_reasons?: string[];
          model_version?: string | null;
        };
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          job_id: string;
          cv_id: string | null;
          match_id: string | null;
          status: ApplicationStatus;
          match_score: number | null;
          cover_letter: string | null;
          application_answers: Json;
          rejection_reason: string | null;
          notes: string | null;
          submitted_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          job_id: string;
          cv_id?: string | null;
          match_id?: string | null;
          status?: ApplicationStatus;
          match_score?: number | null;
          cover_letter?: string | null;
          application_answers?: Json;
          rejection_reason?: string | null;
          notes?: string | null;
          submitted_at?: string | null;
        };
        Update: {
          status?: ApplicationStatus;
          match_score?: number | null;
          cover_letter?: string | null;
          application_answers?: Json;
          rejection_reason?: string | null;
          notes?: string | null;
          submitted_at?: string | null;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          body: string | null;
          type: NotificationType;
          action_url: string | null;
          metadata: Json;
          read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          body?: string | null;
          type?: NotificationType;
          action_url?: string | null;
          metadata?: Json;
          read?: boolean;
        };
        Update: {
          read?: boolean;
        };
      };
      user_feedback: {
        Row: {
          id: string;
          user_id: string;
          job_id: string;
          match_id: string | null;
          feedback_type: FeedbackType;
          previous_score: number | null;
          reason: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          job_id: string;
          match_id?: string | null;
          feedback_type: FeedbackType;
          previous_score?: number | null;
          reason?: string | null;
          metadata?: Json;
        };
        Update: never;
      };
    };
    Functions: Record<string, never>;
    Enums: {
      cv_status: CvStatus;
      application_status: ApplicationStatus;
      remote_type: RemoteType;
      employment_type: EmploymentType;
      experience_level: ExperienceLevel;
      proficiency_level: ProficiencyLevel;
      feedback_type: FeedbackType;
      notification_type: NotificationType;
    };
  };
}

-- Migration 00001: Create Enums
-- Creates the base enum types used across the schema.

CREATE TYPE cv_status AS ENUM ('uploading', 'processing', 'extracting', 'analyzing', 'parsed', 'verified', 'error');
CREATE TYPE application_status AS ENUM ('discovered', 'matched', 'proposal_ready', 'pending_review', 'approved', 'submitted', 'rejected', 'interview', 'offer', 'withdrawn', 'failed');
CREATE TYPE remote_type AS ENUM ('remote', 'hybrid', 'onsite');
CREATE TYPE employment_type AS ENUM ('full_time', 'part_time', 'contract', 'internship', 'freelance');
CREATE TYPE experience_level AS ENUM ('entry', 'mid', 'senior', 'lead', 'executive');
CREATE TYPE proficiency_level AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');
CREATE TYPE feedback_type AS ENUM ('accepted', 'rejected', 'skipped', 'irrelevant', 'applied', 'interview', 'offer');
CREATE TYPE notification_type AS ENUM ('match', 'application', 'interview', 'system', 'feedback');

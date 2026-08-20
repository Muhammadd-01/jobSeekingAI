// ============================================================
// App-wide constants
// ============================================================

/** Maximum CV file size in bytes (10MB) */
export const MAX_CV_FILE_SIZE = 10 * 1024 * 1024;

/** Allowed MIME types for CV upload */
export const ALLOWED_CV_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
] as const;

/** Human-readable file type labels */
export const FILE_TYPE_LABELS: Record<string, string> = {
  'application/pdf': 'PDF',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'text/plain': 'TXT',
};

/** Application status display labels and colors */
export const APPLICATION_STATUS_CONFIG = {
  discovered: { label: 'Discovered', color: '#71717a', icon: 'search' },
  matched: { label: 'Matched', color: '#818cf8', icon: 'link' },
  proposal_ready: { label: 'Proposal Ready', color: '#6366f1', icon: 'file-text' },
  pending_review: { label: 'Pending Review', color: '#fbbf24', icon: 'clock' },
  approved: { label: 'Approved', color: '#34d399', icon: 'check-circle' },
  submitted: { label: 'Submitted', color: '#10b981', icon: 'send' },
  rejected: { label: 'Rejected', color: '#f43f5e', icon: 'x-circle' },
  interview: { label: 'Interview', color: '#818cf8', icon: 'calendar' },
  offer: { label: 'Offer', color: '#10b981', icon: 'award' },
  withdrawn: { label: 'Withdrawn', color: '#71717a', icon: 'minus-circle' },
  failed: { label: 'Failed', color: '#f43f5e', icon: 'alert-circle' },
} as const;

/** Proficiency level display */
export const PROFICIENCY_LABELS = {
  beginner: { label: 'Beginner', value: 1 },
  intermediate: { label: 'Intermediate', value: 2 },
  advanced: { label: 'Advanced', value: 3 },
  expert: { label: 'Expert', value: 4 },
} as const;

/** Remote type display labels */
export const REMOTE_TYPE_LABELS = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  onsite: 'On-site',
} as const;

/** Employment type display labels */
export const EMPLOYMENT_TYPE_LABELS = {
  full_time: 'Full Time',
  part_time: 'Part Time',
  contract: 'Contract',
  internship: 'Internship',
  freelance: 'Freelance',
} as const;

/** Experience level display labels */
export const EXPERIENCE_LEVEL_LABELS = {
  entry: 'Entry Level',
  mid: 'Mid Level',
  senior: 'Senior',
  lead: 'Lead',
  executive: 'Executive',
} as const;

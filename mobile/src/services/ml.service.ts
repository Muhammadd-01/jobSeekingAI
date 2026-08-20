// ============================================================
// ML Service Client
// Communicates with the Python ML service for CV parsing,
// job matching, and ranking
// ============================================================

const ML_SERVICE_URL = process.env.EXPO_PUBLIC_ML_SERVICE_URL ?? 'http://localhost:8000';

interface ParseCVResponse {
  name: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  portfolio_url: string | null;
  skills: Array<{
    skill_name: string;
    skill_category: string;
    confidence: number;
  }>;
  experience: Array<{
    job_title: string;
    company: string | null;
    location: string | null;
    description: string | null;
    start_date: string | null;
    end_date: string | null;
    is_current: boolean;
    duration_months: number | null;
  }>;
  education: Array<{
    institution: string;
    degree: string | null;
    field_of_study: string | null;
    start_date: string | null;
    end_date: string | null;
    grade: string | null;
  }>;
  certifications: string[];
  languages: Array<{
    language: string;
    proficiency: string | null;
  }>;
  raw_text: string;
}

interface MatchJobResponse {
  match_score: number;
  skills_match: number;
  experience_match: number;
  education_match: number;
  location_match: number;
  role_match: number;
  missing_skills: string[];
  reasons: string[];
}

class MLServiceClient {
  private baseUrl: string;

  constructor(baseUrl: string = ML_SERVICE_URL) {
    this.baseUrl = baseUrl;
  }

  /** Check ML service health */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }

  /** Parse a CV file and extract structured data */
  async parseCV(fileUri: string, fileName: string, fileType: string): Promise<ParseCVResponse> {
    const formData = new FormData();

    const response = await fetch(fileUri);
    const blob = await response.blob();

    formData.append('file', blob, fileName);

    const apiResponse = await fetch(`${this.baseUrl}/parse-cv`, {
      method: 'POST',
      body: formData,
    });

    if (!apiResponse.ok) {
      const error = await apiResponse.json().catch(() => ({ detail: 'Unknown error' }));
      throw new Error(error.detail || 'Failed to parse CV');
    }

    return apiResponse.json();
  }

  /** Extract skills from text */
  async extractSkills(text: string): Promise<Array<{ skill_name: string; skill_category: string }>> {
    const response = await fetch(`${this.baseUrl}/extract-skills`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error('Failed to extract skills');
    }

    const data = await response.json();
    return data.skills;
  }

  /** Match a candidate profile against a job description */
  async matchJob(
    candidateProfile: Record<string, unknown>,
    jobDescription: string
  ): Promise<MatchJobResponse> {
    const response = await fetch(`${this.baseUrl}/match-job`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        candidate_profile: candidateProfile,
        job_description: jobDescription,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to match job');
    }

    return response.json();
  }
}

export const mlService = new MLServiceClient();

export interface Job {
  id: string;
  title: string;
  company_name: string;
  url: string;
  description: string;
  salary: string;
  job_type: string;
  publication_date: string;
  candidate_required_location: string;
  category: string;
}

export interface JobSearchResponse {
  jobs: Job[];
  total: number;
}

const ML_SERVICE_URL = process.env.EXPO_PUBLIC_ML_SERVICE_URL || 'http://localhost:8000';

export const jobService = {
  searchJobs: async (query: string, page: number = 1, limit: number = 20): Promise<JobSearchResponse> => {
    try {
      // Mocking for now if service is not available, or just hitting the service
      const url = new URL(`${ML_SERVICE_URL}/search-jobs`);
      if (query) {
        url.searchParams.append('query', query);
      }
      url.searchParams.append('page', page.toString());
      url.searchParams.append('limit', limit.toString());

      const response = await fetch(url.toString(), {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch jobs');
      }
      
      const data = await response.json();
      // Assume API returns { jobs: [...], total: ... }
      // If the Remotive ML API returns just an array, we can map it
      if (Array.isArray(data)) {
         return { jobs: data, total: data.length };
      } else if (data.jobs) {
         return data;
      } else if (data.data) {
         return { jobs: data.data, total: data.data.length };
      }
      return { jobs: [], total: 0 };
    } catch (error) {
      console.error('Error fetching jobs:', error);
      // Fallback data for testing if ML service is down
      return {
        jobs: [
          {
            id: '1',
            title: 'Frontend Developer',
            company_name: 'Tech Corp',
            url: 'https://example.com/job/1',
            description: '<p>Looking for a strong React developer.</p>',
            salary: '$100k - $120k',
            job_type: 'full_time',
            publication_date: new Date().toISOString(),
            candidate_required_location: 'Remote',
            category: 'Software Development'
          },
          {
            id: '2',
            title: 'React Native Engineer',
            company_name: 'Mobile First',
            url: 'https://example.com/job/2',
            description: '<p>Join our mobile team using Expo!</p>',
            salary: 'Competitive',
            job_type: 'contract',
            publication_date: new Date().toISOString(),
            candidate_required_location: 'Worldwide',
            category: 'Software Development'
          }
        ],
        total: 2
      };
    }
  },
  
  getJobById: async (id: string): Promise<Job | null> => {
    try {
      const url = new URL(`${ML_SERVICE_URL}/jobs/${id}`);
      const response = await fetch(url.toString(), {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      if (!response.ok) {
         if (response.status === 404) return null;
         throw new Error('Failed to fetch job');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching job:', error);
      // Fallback
      return {
        id,
        title: 'Mocked Job Position',
        company_name: 'Mock Company',
        url: 'https://example.com/job/' + id,
        description: '<p>This is a detailed job description for ' + id + '.</p>',
        salary: '$100k - $120k',
        job_type: 'full_time',
        publication_date: new Date().toISOString(),
        candidate_required_location: 'Remote',
        category: 'Software Development'
      };
    }
  }
};

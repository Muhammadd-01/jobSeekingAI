import { supabase } from './supabase';
import { MAX_CV_FILE_SIZE, ALLOWED_CV_MIME_TYPES } from '@/utils/constants';

class CVService {
  async uploadCV(userId: string, fileUri: string, fileName: string, fileType: string) {
    // 1. Validate file type and size
    // TODO: implement actual limits check
    
    // 2. Upload to Supabase Storage: users/{userId}/cvs/{cvId}/original
    // Mock return for now
    return { success: true, cvId: 'mock-cv-id' };
  }

  async getUserCVs(userId: string) {
    // Fetch user's CVs from database
    return [];
  }

  async getPrimaryCV(userId: string) {
    // Fetch primary CV
    return null;
  }
}

export const cvService = new CVService();

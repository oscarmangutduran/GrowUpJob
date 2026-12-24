import { supabase } from './supabase';
import {
  Company,
  CompanyReview,
  Course,
  JobApplication,
  JobListing,
  Profile,
  PublicJob,
} from '../types/database.types';

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

async function getAuthHeaders(): Promise<Record<string, string>> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.access_token) {
    return { Authorization: `Bearer ${session.access_token}` };
  }
  return {};
}

async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const authHeaders = await getAuthHeaders();
  const isFormData = typeof FormData !== 'undefined' && init.body instanceof FormData;

  const headers: Record<string, string> = {
    ...authHeaders,
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(init.headers as Record<string, string> | undefined),
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload?.error || `Error de API (${response.status})`);
  }

  return payload.data as T;
}

export const api = {
  getJobs: () => apiRequest<JobListing[]>('/jobs'),
  getPublicJobs: () => apiRequest<PublicJob[]>('/public-jobs'),
  getCourses: () => apiRequest<Course[]>('/courses'),
  getCompanies: () => apiRequest<Company[]>('/companies'),
  createCompanyReview: (
    companyId: string,
    review: {
      autor?: string;
      cargo?: string;
      texto: string;
      rating: number;
      insignias_votadas?: string[];
    }
  ) =>
    apiRequest<CompanyReview>(`/companies/${companyId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(review),
    }),
  getProfile: () => apiRequest<Profile>('/profile'),
  updateProfile: (updates: Partial<Profile>) =>
    apiRequest<Profile>('/profile', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),
  uploadCV: (formData: FormData) =>
    apiRequest<{ filePath: string; name: string; size: string }>('/profile/cv', {
      method: 'POST',
      body: formData,
    }),
  uploadAvatar: (formData: FormData) =>
    apiRequest<{ avatar_url: string; filePath: string }>('/profile/avatar', {
      method: 'POST',
      body: formData,
    }),
  getApplications: () => apiRequest<JobApplication[]>('/applications'),
  createApplication: (job_listing_id: string, notas?: string) =>
    apiRequest<JobApplication>('/applications', {
      method: 'POST',
      body: JSON.stringify({ job_listing_id, notas }),
    }),
};

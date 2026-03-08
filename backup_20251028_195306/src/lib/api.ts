// src/lib/api.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Public endpoints (no auth required)
export const getBlogs = async (): Promise<any[]> => {
  const response = await api.get('/blogs');
  return response.data as any[];
};

export const getBlog = async (id: string): Promise<any> => {
  const response = await api.get(`/blogs/${id}`);
  return response.data;
};

// Admin endpoints (require auth)
export const adminGetBlogs = async (): Promise<any[]> => {
  const response = await api.get('/api/admin/blogs');
  return response.data as any[];
};

export const adminCreateBlog = async (blogData: any): Promise<any> => {
  const response = await api.post('/api/admin/blogs', blogData);
  return response.data;
};

export const adminUpdateBlog = async (id: string, blogData: any): Promise<any> => {
  const response = await api.put(`/api/admin/blogs/${id}`, blogData);
  return response.data;
};

export const adminDeleteBlog = async (id: string): Promise<void> => {
  await api.delete(`/api/admin/blogs/${id}`);
};

export const adminPublishBlog = async (id: string): Promise<any> => {
  const response = await api.patch(`/api/admin/blogs/${id}/publish`);
  return response.data;
};

// AI endpoints
export const generateBlog = async (prompt: string): Promise<any> => {
  const response = await api.post('/api/ai/generate-blog', { prompt });
  return response.data;
};

export const generateNewsletter = async (prompt: string): Promise<any> => {
  const response = await api.post('/api/ai/generate-newsletter', { prompt });
  return response.data;
};

export const generateActivity = async (prompt: string, ageRange?: string): Promise<any> => {
  const response = await api.post('/api/ai/generate-activity', { prompt, ageRange });
  return response.data;
};

export const generateLessonPlan = async (prompt: string, duration?: string): Promise<any> => {
  const response = await api.post('/api/ai/generate-lesson-plan', { prompt, duration });
  return response.data;
};

// Auth endpoints
export const login = async (email: string, password: string): Promise<any> => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (userData: any): Promise<any> => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const getProfile = async (): Promise<any> => {
  const response = await api.get('/auth/profile');
  return response.data;
};

export const updateProfile = async (userData: any): Promise<any> => {
  const response = await api.put('/auth/profile', userData);
  return response.data;
};

// Export the api instance as default
export default api;


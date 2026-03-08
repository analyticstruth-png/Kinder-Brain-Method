// src/services/AuthService.ts
import { User, Subscription } from '../contexts/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: 'parent' | 'teacher';
}

class AuthService {
  private token: string | null = null;
  private user: User | null = null;

  constructor() {
    this.token = localStorage.getItem('authToken');
    this.loadUserFromStorage();
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token ? { 'Authorization': `Bearer ${this.token}` } : {}),
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  private loadUserFromStorage() {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        this.user = JSON.parse(userData);
      } catch (error) {
        console.error('Failed to parse user data from storage:', error);
        this.clearAuth();
      }
    }
  }

  private saveAuth(token: string, user: User) {
    this.token = token;
    this.user = user;
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  private clearAuth() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }

  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    try {
      const data = await this.request('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });

      this.saveAuth(data.token, data.user);
      return data;
    } catch (error) {
      this.clearAuth();
      throw error;
    }
  }

  async register(userData: RegisterData): Promise<{ user: User; token: string }> {
    try {
      const data = await this.request('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });

      this.saveAuth(data.token, data.user);
      return data;
    } catch (error) {
      this.clearAuth();
      throw error;
    }
  }

  async getCurrentUser(): Promise<User | null> {
    if (!this.token) return null;

    try {
      const user = await this.request('/api/auth/me');
      this.user = user;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error) {
      this.clearAuth();
      return null;
    }
  }

  async getSubscription(): Promise<Subscription | null> {
    if (!this.token) return null;

    try {
      const subscriptions = await this.request('/api/subscriptions');
      return subscriptions[0] || null;
    } catch (error) {
      console.error('Failed to fetch subscription:', error);
      return null;
    }
  }

  logout() {
    this.clearAuth();
    // Optional: Call logout endpoint
    if (this.token) {
      fetch(`${API_BASE}/api/auth/logout`, { 
        method: 'POST',
        headers: { 'Authorization': `Bearer ${this.token}` }
      }).catch(console.error);
    }
  }

  getToken(): string | null {
    return this.token;
  }

  getUser(): User | null {
    return this.user;
  }

  isAuthenticated(): boolean {
    return !!this.token && !!this.user;
  }
}

export const authService = new AuthService();

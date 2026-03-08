// src/services/SubscriptionService.ts - FIXED VERSION
import { authService } from './AuthService';

export interface CheckoutSession {
  id: string;
  url: string;
}

export interface SubscriptionData {
  id: string;
  status: string;
  plan: string;
  currentPeriodEnd?: string;
}

class SubscriptionService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    const url = `${API_BASE}${endpoint}`;
    
    const token = authService.getToken();
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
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

  async createCheckoutSession(plan: string): Promise<CheckoutSession> {
    // For authenticated users - use authenticated endpoint
    if (authService.isAuthenticated()) {
      console.log('🔐 Using authenticated checkout for:', plan);
      return await this.request('/api/subscriptions/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ plan }),
      });
    }

    // For guest users - use guest checkout endpoint (NO authentication required)
    console.log('👤 Using guest checkout for:', plan);
    return await this.request('/api/subscriptions/guest-checkout', {
      method: 'POST',
      body: JSON.stringify({ plan }),
    });
  }

  async getCurrentSubscription(): Promise<SubscriptionData[]> {
    if (!authService.isAuthenticated()) {
      return [];
    }

    try {
      return await this.request('/api/subscriptions');
    } catch (error) {
      console.error('Failed to fetch subscription:', error);
      return [];
    }
  }

  async checkSubscriptionStatus(): Promise<SubscriptionData | null> {
    const subscriptions = await this.getCurrentSubscription();
    return subscriptions[0] || null;
  }

  async hasActiveSubscription(): Promise<boolean> {
    const subscription = await this.checkSubscriptionStatus();
    return subscription?.status === 'active' || false;
  }
}

export const subscriptionService = new SubscriptionService();

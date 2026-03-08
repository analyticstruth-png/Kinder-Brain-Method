// Subscription Verification Service
class SubscriptionService {
  private static instance: SubscriptionService;
  private baseUrl = 'http://localhost:3001/api';

  private constructor() {}

  static getInstance(): SubscriptionService {
    if (!SubscriptionService.instance) {
      SubscriptionService.instance = new SubscriptionService();
    }
    return SubscriptionService.instance;
  }

  async verifySubscription(email: string): Promise<{
    hasSubscription: boolean;
    plan: string;
    status: string;
    customerId?: string;
  }> {
    try {
      const response = await fetch(`${this.baseUrl}/verify-subscription`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Subscription verification failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Subscription verification error:', error);
      
      // Fallback: Check localStorage for existing subscription
      const paidUser = localStorage.getItem('paidUser');
      if (paidUser) {
        const userData = JSON.parse(paidUser);
        if (userData.email === email && userData.isPaidUser) {
          return {
            hasSubscription: true,
            plan: userData.plan || 'family',
            status: 'active'
          };
        }
      }
      
      return {
        hasSubscription: false,
        plan: '',
        status: 'none'
      };
    }
  }

  async createSubscriptionSession(email: string, planId: string) {
    try {
      const response = await fetch(`${this.baseUrl}/create-subscription`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, planId }),
      });

      if (!response.ok) {
        throw new Error('Failed to create subscription session');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Create subscription error:', error);
      throw error;
    }
  }

  // Store subscription data in localStorage
  storeSubscriptionData(email: string, plan: string, customerId?: string) {
    const subscriptionData = {
      email,
      plan,
      customerId,
      isPaidUser: true,
      subscriptionDate: new Date().toISOString(),
      accessDate: new Date().toISOString()
    };
    
    localStorage.setItem('paidUser', JSON.stringify(subscriptionData));
    console.log('💳 Subscription data stored:', subscriptionData);
  }

  // Check if user has active subscription
  hasActiveSubscription(): boolean {
    const paidUser = localStorage.getItem('paidUser');
    if (!paidUser) return false;

    try {
      const userData = JSON.parse(paidUser);
      return userData.isPaidUser === true && userData.email;
    } catch {
      return false;
    }
  }

  // Get current subscription info
  getCurrentSubscription() {
    const paidUser = localStorage.getItem('paidUser');
    if (!paidUser) return null;

    try {
      return JSON.parse(paidUser);
    } catch {
      return null;
    }
  }
}

export default SubscriptionService.getInstance();

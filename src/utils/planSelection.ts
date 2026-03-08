// src/utils/planSelection.ts
interface PlanSelectionResult {
  success: boolean;
  message?: string;
  redirectUrl?: string;
  requiresPassword?: boolean;
  token?: string;
  user?: any;
}

export const handlePlanSelection = async (
  plan: 'free' | 'parent' | 'teacher', 
  email: string
): Promise<PlanSelectionResult> => {
  try {
    if (plan === 'free') {
      // Handle free signup
      const response = await fetch('/api/auth/free-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: email.split('@')[0] })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Store session token for free user
        if (data.sessionToken) {
          localStorage.setItem('token', data.sessionToken);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        return { 
          success: true, 
          redirectUrl: '/free-dashboard',
          requiresPassword: !data.user?.hasPassword
        };
      } else {
        return { success: false, message: data.error };
      }
    } else {
      // Handle paid plan - redirect to Stripe checkout
      const response = await fetch('/api/subscriptions/guest-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          plan, 
          customerEmail: email 
        })
      });
      
      const data = await response.json();
      
      if (response.ok && data.url) {
        // Redirect to Stripe checkout
        window.location.href = data.url;
        return { success: true };
      } else {
        return { success: false, message: data.error || 'Failed to create checkout session' };
      }
    }
  } catch (error: any) {
    console.error('Plan selection error:', error);
    return { success: false, message: error.message || 'An error occurred' };
  }
};

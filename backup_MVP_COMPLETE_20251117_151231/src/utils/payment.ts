// kinder-brain-development/src/utils/payment.ts
interface CompleteRegistrationResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
    hasPassword: boolean;
    subscription: {
      plan: string;
      status: string;
    };
  };
  requiresPassword?: boolean;
  isNewUser?: boolean;
}

export const handlePaymentSuccess = async (
  sessionId: string, 
  customerEmail: string, 
  password?: string
): Promise<CompleteRegistrationResponse> => {
  try {
    console.log('🔄 Completing registration after payment...', { sessionId: sessionId.substring(0, 10) + '...', customerEmail });
    
    const response = await fetch('/api/auth/complete-registration', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        sessionId, 
        customerEmail, 
        password 
      }),
    });
    
    const data: CompleteRegistrationResponse = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }
    
    console.log('✅ Registration response:', data);
    
    if (data.success && data.token && data.user) {
      // Store auth data
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Update any global state if using React context/Redux
      if (typeof window !== 'undefined' && (window as any).updateAuthState) {
        (window as any).updateAuthState({ 
          user: data.user, 
          token: data.token,
          isAuthenticated: true 
        });
      }
    }
    
    return data;
  } catch (error: any) {
    console.error('❌ Payment completion failed:', error);
    throw new Error(error.message || 'Failed to complete registration');
  }
};

export const redirectToDashboard = (userRole: string = 'parent') => {
  // Redirect based on user role
  const dashboardPath = userRole === 'teacher' ? '/teacher-dashboard' : '/paid-dashboard';
  console.log('🔀 Redirecting to:', dashboardPath);
  
  // Use window.location for full page reload to ensure auth state is picked up
  window.location.href = dashboardPath;
};

export const handlePaymentError = (error: any) => {
  console.error('💳 Payment error:', error);
  // Show user-friendly error message
  alert(error.message || 'Payment processing failed. Please try again or contact support.');
};
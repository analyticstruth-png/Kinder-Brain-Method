// src/pages/Success.tsx
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import PaymentSuccessHandler from '../components/PaymentSuccessHandler';

const SuccessPage: React.FC = () => {
  const router = useRouter();
  const [sessionId, setSessionId] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [plan, setPlan] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Get parameters from URL query string
    const { session_id, customer_email, plan: planParam } = router.query;
    
    console.log('🔍 Success page query params:', { session_id, customer_email, plan: planParam });
    
    if (session_id && typeof session_id === 'string') {
      setSessionId(session_id);
    } else {
      setError('No session ID found. Please contact support.');
      return;
    }
    
    if (customer_email && typeof customer_email === 'string') {
      setCustomerEmail(customer_email);
    } else {
      setError('No customer email found. Please contact support.');
      return;
    }
    
    if (planParam && typeof planParam === 'string') {
      setPlan(planParam);
    }
  }, [router.query]);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
          <div className="text-red-500 text-center">
            <h2 className="text-2xl font-bold mb-4">Registration Failed</h2>
            <p className="mb-6">{error}</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold mb-4">Processing Payment...</h2>
          <p className="text-gray-600 mb-4">Please wait while we verify your payment.</p>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <PaymentSuccessHandler 
          sessionId={sessionId}
          customerEmail={customerEmail}
          onError={setError}
        />
      </div>
    </div>
  );
};

export default SuccessPage;
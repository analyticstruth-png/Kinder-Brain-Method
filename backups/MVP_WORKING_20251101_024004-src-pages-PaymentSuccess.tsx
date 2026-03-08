import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Loader } from 'lucide-react';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      // In a real app, you would verify the payment with your backend
      console.log('Payment successful for session:', sessionId);
      
      // Simulate verification
      setTimeout(() => {
        setStatus('success');
        
        // Store payment success in localStorage
        const paymentData = {
          sessionId,
          paidAt: new Date().toISOString(),
          plan: 'family'
        };
        localStorage.setItem('paymentSuccess', JSON.stringify(paymentData));
        
        // Redirect to parent dashboard after 3 seconds
        setTimeout(() => {
          window.location.href = '/parent-dashboard';
        }, 3000);
      }, 2000);
    } else {
      setStatus('error');
    }
  }, [sessionId]);

  return (
    <div style={{ 
      padding: '40px 20px', 
      textAlign: 'center',
      fontFamily: 'Comic Sans MS, cursive, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ 
        background: 'rgba(255,255,255,0.95)',
        padding: '40px',
        borderRadius: '20px',
        color: '#333',
        maxWidth: '500px',
        width: '100%'
      }}>
        {status === 'loading' && (
          <>
            <Loader size={64} className="loading-spinner" style={{ color: '#4a7a2d', margin: '0 auto 20px' }} />
            <h2>Processing Your Payment...</h2>
            <p>Please wait while we confirm your subscription.</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <CheckCircle size={64} style={{ color: '#4CAF50', margin: '0 auto 20px' }} />
            <h2>Payment Successful! 🎉</h2>
            <p>Thank you for subscribing to our Family Plan!</p>
            <p>You now have full access to all games and features.</p>
            <div style={{ marginTop: '20px', padding: '15px', background: '#f0f8f0', borderRadius: '10px' }}>
              <p style={{ margin: 0, color: '#4a7a2d' }}>
                Redirecting to your Parent Dashboard...
              </p>
            </div>
          </>
        )}
        
        {status === 'error' && (
          <>
            <XCircle size={64} style={{ color: '#f44336', margin: '0 auto 20px' }} />
            <h2>Payment Error</h2>
            <p>There was an issue processing your payment.</p>
            <button 
              onClick={() => navigate('/')}
              style={{
                background: '#4a7a2d',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '10px',
                cursor: 'pointer',
                marginTop: '20px'
              }}
            >
              Return to Home
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;

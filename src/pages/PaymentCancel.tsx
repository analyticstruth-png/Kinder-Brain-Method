import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';

const PaymentCancel = () => {
  const navigate = useNavigate();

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
        <XCircle size={64} style={{ color: '#ff6b6b', margin: '0 auto 20px' }} />
        <h2>Payment Cancelled</h2>
        <p>Your payment was cancelled. No charges have been made.</p>
        <p>Feel free to try again when you're ready!</p>
        
        <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              background: '#4a7a2d',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              cursor: 'pointer'
            }}
          >
            Return to Home
          </button>
          <button 
            onClick={() => navigate(-1)}
            style={{
              background: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              cursor: 'pointer'
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;

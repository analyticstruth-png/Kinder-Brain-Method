import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const PaymentSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showRegistration, setShowRegistration] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');

  const sessionId = searchParams.get('session_id');
  const customerEmail = searchParams.get('customer_email');

  useEffect(() => {
    if (customerEmail) {
      setUserEmail(customerEmail);
    }
    
    // Check if user already exists
    const existingUser = localStorage.getItem('paidUser');
    if (existingUser) {
      const userData = JSON.parse(existingUser);
      if (userData.email === customerEmail) {
        // User exists, redirect to dashboard
        navigate('/parent');
        return;
      }
    }
    
    // Show registration form for new users
    setShowRegistration(true);
  }, [customerEmail, navigate]);

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Create user account
      const userData = {
        email: userEmail,
        password: userPassword,
        stripeSessionId: sessionId,
        subscriptionStatus: 'active',
        plan: 'family',
        subscriptionDate: new Date().toISOString(),
        accessDate: new Date().toISOString(),
        isPaidUser: true
      };

      // Save to localStorage (replace with your backend)
      localStorage.setItem('paidUser', JSON.stringify(userData));
      localStorage.setItem('userEmail', userEmail);
      
      setAccountCreated(true);
      
      // Redirect to parent dashboard after success
      setTimeout(() => {
        navigate('/parent');
      }, 2000);
      
    } catch (error) {
      console.error('Account creation failed:', error);
      alert('Account creation failed. Please try again.');
    }
  };

  if (accountCreated) {
    return (
      <div className="success-container" style={{ textAlign: 'center', padding: '50px' }}>
        <div className="success-icon" style={{ fontSize: '80px', marginBottom: '20px' }}>🎉</div>
        <h1>Account Created Successfully!</h1>
        <p>Redirecting you to your Parent Dashboard...</p>
        <div className="loading-spinner" style={{ marginTop: '20px' }}>⏳</div>
      </div>
    );
  }

  return (
    <div className="payment-success" style={{ maxWidth: '500px', margin: '50px auto', padding: '30px' }}>
      <div className="success-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>✅</div>
        <h1>Payment Successful!</h1>
        <p style={{ color: '#666', fontSize: '18px' }}>Welcome to KinderBrain Development Family Plan</p>
      </div>

      {showRegistration && (
        <div className="registration-form" style={{ background: '#f8f9fa', padding: '30px', borderRadius: '15px' }}>
          <h2 style={{ marginBottom: '20px' }}>Create Your Account</h2>
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Create your account to access your Parent Dashboard and track your child's progress.
          </p>
          
          <form onSubmit={handleCreateAccount}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Email Address
              </label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
                placeholder="your-email@example.com"
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Create Password
              </label>
              <input
                type="password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                required
                minLength={6}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
                placeholder="Create a secure password"
              />
            </div>
            
            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(45deg, #FF69B4, #9370DB)',
                color: 'white',
                border: 'none',
                padding: '15px',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Create Account & Access Dashboard
            </button>
          </form>
        </div>
      )}

      <div className="next-steps" style={{ marginTop: '30px', textAlign: 'center' }}>
        <h3>What's Next?</h3>
        <ul style={{ textAlign: 'left', color: '#666', lineHeight: '1.6' }}>
          <li>📊 Access your Parent Dashboard</li>
          <li>👧 Set up your child's profile</li>
          <li>🎮 Start with AI-powered learning activities</li>
          <li>📈 Track cognitive development progress</li>
        </ul>
      </div>
    </div>
  );
};

export default PaymentSuccess;

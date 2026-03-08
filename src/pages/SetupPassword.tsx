import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SetupPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSetupPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    if (password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    try {
      // Check if this email has an active Stripe subscription
      const subscriptionCheck = await fetch('/api/check-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (subscriptionCheck.ok) {
        const subscriptionData = await subscriptionCheck.json();
        
        if (subscriptionData.hasActiveSubscription) {
          // Create user account with the subscription data
          const userData = {
            email: email,
            password: password, // In real app, this would be hashed
            stripeCustomerId: subscriptionData.customerId,
            subscriptionStatus: 'active',
            plan: 'family',
            subscriptionDate: subscriptionData.subscriptionDate,
            accessDate: new Date().toISOString(),
            isPaidUser: true
          };

          // Save to localStorage (replace with backend in production)
          localStorage.setItem('paidUser', JSON.stringify(userData));
          localStorage.setItem('userEmail', email);
          
          console.log('✅ Password setup complete for:', email);
          alert('Password setup successful! Redirecting to your dashboard...');
          
          navigate('/parent');
        } else {
          alert('No active subscription found for this email. Please check your email or contact support.');
        }
      } else {
        alert('Error checking subscription status. Please contact support.');
      }
    } catch (error) {
      console.error('Password setup failed:', error);
      alert('Setup failed. Please try again or contact support.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkipForNow = () => {
    // For demo purposes, create a temporary account
    const tempUserData = {
      email: email || 'demo@example.com',
      password: 'demo',
      subscriptionStatus: 'active',
      plan: 'family',
      subscriptionDate: new Date().toISOString(),
      accessDate: new Date().toISOString(),
      isPaidUser: true,
      isTemporary: true
    };

    localStorage.setItem('paidUser', JSON.stringify(tempUserData));
    localStorage.setItem('userEmail', email || 'demo@example.com');
    
    alert('Temporary access granted. Please set up a proper password later.');
    navigate('/parent');
  };

  return (
    <div className="setup-password-container" style={{ 
      maxWidth: '450px', 
      margin: '50px auto', 
      padding: '40px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    }}>
      <div className="setup-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#333', marginBottom: '10px' }}>Setup Your Account 🔐</h1>
        <p style={{ color: '#666' }}>Create a password for your existing subscription</p>
      </div>

      <form onSubmit={handleSetupPassword}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          <small style={{ color: '#666', fontSize: '12px', marginTop: '5px', display: 'block' }}>
            Use the same email you used for Stripe payment
          </small>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
            Create Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '16px'
            }}
            placeholder="Create a secure password (min 6 characters)"
          />
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
            Confirm Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '16px'
            }}
            placeholder="Re-enter your password"
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: '100%',
            background: 'linear-gradient(45deg, #FF69B4, #9370DB)',
            color: 'white',
            border: 'none',
            padding: '15px',
            borderRadius: '25px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading ? 0.7 : 1,
            marginBottom: '15px'
          }}
        >
          {isLoading ? 'Setting Up...' : 'Create Account & Continue'}
        </button>
      </form>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={handleSkipForNow}
          style={{
            background: 'transparent',
            border: '2px solid #9370DB',
            color: '#9370DB',
            padding: '12px 24px',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Skip for Now (Demo)
        </button>
      </div>

      <div className="setup-footer" style={{ marginTop: '30px', textAlign: 'center', color: '#666' }}>
        <p style={{ fontSize: '14px' }}>
          Already set up your password? <a href="/subscriber-login" style={{ color: '#9370DB' }}>Sign In Here</a>
        </p>
        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          Need help? <a href="/contact" style={{ color: '#9370DB' }}>Contact Support</a>
        </p>
      </div>
    </div>
  );
};

export default SetupPassword;

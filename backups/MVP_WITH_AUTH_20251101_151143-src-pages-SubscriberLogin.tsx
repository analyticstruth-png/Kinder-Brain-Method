import React, { useState } from 'react';

const SimpleSubscriberLogin: React.FC = () => {
  const [email, setEmail] = useState('analyticstruth@gmail.com');

  const handleAccess = () => {
    // Simple localStorage setup for paid user
    const paidUserData = {
      email: email,
      accessDate: new Date().toISOString(),
      isPaidUser: true,
      plan: 'family',
      subscriptionDate: new Date().toISOString()
    };
    
    localStorage.setItem('paidUser', JSON.stringify(paidUserData));
    console.log('✅ Paid user access granted for:', email);
    
    // Redirect to parent dashboard
    window.location.href = '/parent-dashboard';
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '3rem',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        maxWidth: '500px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0', color: '#2d3748' }}>
            Subscriber Access
          </h1>
          <p style={{ color: '#718096', margin: 0 }}>
            Access your Parent Dashboard
          </p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4a5568', fontWeight: '600' }}>
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            style={{
              width: '100%',
              padding: '1rem',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          />
        </div>

        <div style={{ 
          background: '#f0fff4', 
          border: '1px solid #9ae6b4',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: '#48bb78' }}>✓</span>
            <span>Ready to grant Parent Dashboard access</span>
          </div>
        </div>

        <button
          onClick={handleAccess}
          style={{
            width: '100%',
            padding: '1rem 2rem',
            background: '#4299e1',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '1rem'
          }}
        >
          Access Parent Dashboard
        </button>

        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: '#f7fafc', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0.5rem 0', color: '#718096', fontSize: '0.9rem' }}>
            🔒 This grants immediate access to Parent Dashboard
          </p>
          <p style={{ margin: '0.5rem 0', color: '#718096', fontSize: '0.9rem' }}>
            🎮 You'll get all premium features
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimpleSubscriberLogin;

import React, { useEffect, useState } from 'react';
import { CheckCircle, Users, Gamepad, Award, Star, ArrowRight, Shield } from 'lucide-react';
import UserRegistration from '../components/UserRegistration';

const PaymentSuccess: React.FC = () => {
  const [countdown, setCountdown] = useState(10);
  const [userEmail, setUserEmail] = useState('');
  const [showRegistration, setShowRegistration] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  useEffect(() => {
    // Get email from URL parameters or use a default
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email') || 'customer@example.com';
    setUserEmail(email);

    // Check if user already has an account
    const existingUser = localStorage.getItem('paidUser');
    if (existingUser) {
      try {
        const userData = JSON.parse(existingUser);
        if (userData.hasPassword) {
          // User already has account, redirect to dashboard
          setAccountCreated(true);
          startCountdown();
          return;
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }

    // New user - show registration
    setShowRegistration(true);

  }, []);

  const startCountdown = () => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          window.location.href = '/parent-dashboard';
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  };

  const handleRegistrationSuccess = (userData: any) => {
    setAccountCreated(true);
    setShowRegistration(false);
    startCountdown();
  };

  const handleRegistrationCancel = () => {
    // Even if they cancel registration, still grant basic access
    const basicUserData = {
      email: userEmail,
      accessDate: new Date().toISOString(),
      isPaidUser: true,
      plan: 'family',
      subscriptionDate: new Date().toISOString(),
      hasPassword: false
    };
    
    localStorage.setItem('paidUser', JSON.stringify(basicUserData));
    setAccountCreated(true);
    setShowRegistration(false);
    startCountdown();
  };

  const goToDashboardNow = () => {
    window.location.href = '/parent-dashboard';
  };

  if (showRegistration) {
    return (
      <div className="payment-success-onboarding">
        <div className="onboarding-container">
          <UserRegistration 
            email={userEmail}
            onSuccess={handleRegistrationSuccess}
            onCancel={handleRegistrationCancel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="payment-success-onboarding">
      <div className="onboarding-container">
        {/* Success Header */}
        <div className="success-header">
          <div className="success-icon">
            {accountCreated ? (
              <Shield size={80} color="#48bb78" />
            ) : (
              <CheckCircle size={80} color="#48bb78" />
            )}
          </div>
          <h1>
            {accountCreated ? 'Account Created! 🎉' : 'Welcome to the Family! 🎉'}
          </h1>
          <p className="success-subtitle">
            {accountCreated 
              ? 'Your Parent Dashboard is ready!' 
              : 'Your Family Plan is now active and ready to use!'
            }
          </p>
        </div>

        {accountCreated ? (
          <>
            {/* Account Created Success */}
            <div className="success-message">
              <div className="success-checkmark">✓</div>
              <h3>Your account has been successfully created!</h3>
              <p>You can now securely access your Parent Dashboard anytime using your email and password.</p>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                onClick={goToDashboardNow}
                className="primary-button large"
              >
                <Gamepad size={20} />
                Go to Parent Dashboard 
                <span className="countdown">({countdown})</span>
              </button>
            </div>

            {/* Security Info */}
            <div className="security-info">
              <h4>🔒 Your Account Security</h4>
              <div className="security-features">
                <div className="security-item">
                  <Shield size={20} color="#48bb78" />
                  <span>Password-protected access</span>
                </div>
                <div className="security-item">
                  <span>📧</span>
                  <span>Login: <strong>{userEmail}</strong></span>
                </div>
                <div className="security-item">
                  <span>🔄</span>
                  <span>Password recovery available</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Regular Payment Success Content */}
            <div className="onboarding-steps">
              <div className="step completed">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Payment Processed</h3>
                  <p>Your subscription is active</p>
                </div>
              </div>
              <div className="step current">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Account Setup</h3>
                  <p>Create secure login</p>
                </div>
              </div>
              <div className="step next">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Parent Dashboard</h3>
                  <p>Access all features</p>
                </div>
              </div>
            </div>

            {/* Benefits Section */}
            <div className="benefits-section">
              <h2>🎮 What You Can Do Now</h2>
              <div className="benefits-grid">
                <div className="benefit-card">
                  <Users size={32} color="#4299e1" />
                  <h3>Add Family Members</h3>
                  <p>Set up profiles for up to 3 children</p>
                </div>
                <div className="benefit-card">
                  <Gamepad size={32} color="#ed8936" />
                  <h3>Access All Games</h3>
                  <p>Full library of educational games</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                onClick={() => setShowRegistration(true)}
                className="primary-button large"
              >
                <Shield size={20} />
                Set Up Your Account
              </button>
              
              <button 
                onClick={handleRegistrationCancel}
                className="secondary-button"
              >
                Skip for Now
                <small>(Less secure)</small>
              </button>
            </div>
          </>
        )}

        {/* Support Info */}
        <div className="support-info">
          <p>📧 Welcome email sent to: <strong>{userEmail}</strong></p>
          <p>🔒 Secure account • 🎮 Instant access • 📊 Progress tracking ready</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;

// kinder-brain-development/src/components/PaymentSuccessHandler.tsx
import React, { useState, useEffect } from 'react';
import { handlePaymentSuccess, redirectToDashboard } from '../utils/payment';

interface PaymentSuccessHandlerProps {
  sessionId: string;
  customerEmail: string;
  onError: (error: string) => void;
}

const PaymentSuccessHandler: React.FC<PaymentSuccessHandlerProps> = ({
  sessionId,
  customerEmail,
  onError
}) => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [requiresPassword, setRequiresPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    completeRegistration();
  }, []);

  const completeRegistration = async (userPassword?: string) => {
    try {
      setIsProcessing(true);
      const result = await handlePaymentSuccess(sessionId, customerEmail, userPassword);
      
      if (result.success) {
        if (result.requiresPassword && !userPassword) {
          // Show password form
          setRequiresPassword(true);
          setIsProcessing(false);
        } else if (result.token && result.user) {
          // Auto-login and redirect
          console.log('✅ Auto-login successful, redirecting...');
          redirectToDashboard(result.user.role);
        } else {
          // Should not happen, but fallback
          console.warn('Unexpected response:', result);
          onError('Registration completed but unable to login automatically. Please try logging in manually.');
        }
      } else {
        onError(result.message || 'Registration failed');
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      onError(error.message || 'Failed to complete registration');
    } finally {
      if (!requiresPassword) {
        setIsProcessing(false);
      }
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password) {
      onError('Password is required');
      return;
    }
    
    if (password !== confirmPassword) {
      onError('Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      onError('Password must be at least 6 characters');
      return;
    }
    
    completeRegistration(password);
  };

  if (isProcessing && !requiresPassword) {
    return (
      <div className="payment-processing">
        <h3>Completing Your Registration...</h3>
        <p>Please wait while we set up your account.</p>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (requiresPassword) {
    return (
      <div className="password-setup">
        <h3>Set Your Password</h3>
        <p>Please create a password to secure your account.</p>
        <form onSubmit={handlePasswordSubmit}>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Enter your password"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Confirm your password"
            />
          </div>
          <button type="submit" disabled={isProcessing}>
            {isProcessing ? 'Setting Up...' : 'Complete Registration'}
          </button>
        </form>
      </div>
    );
  }

  return null;
};

export default PaymentSuccessHandler;
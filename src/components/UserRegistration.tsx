import React, { useState } from 'react';
import { Key, Mail, User, Shield, CheckCircle } from 'lucide-react';

interface UserRegistrationProps {
  email: string;
  onSuccess: (userData: any) => void;
  onCancel: () => void;
}

const UserRegistration: React.FC<UserRegistrationProps> = ({ 
  email, 
  onSuccess, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call to create user account
      const userData = {
        email: email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        isPaidUser: true,
        plan: 'family',
        subscriptionDate: new Date().toISOString(),
        hasPassword: true
      };

      // Store in localStorage (in real app, this would be proper auth)
      localStorage.setItem('paidUser', JSON.stringify(userData));
      localStorage.setItem('userAuth', JSON.stringify({
        email: email,
        isAuthenticated: true,
        lastLogin: new Date().toISOString()
      }));

      console.log('🔐 User account created:', userData);
      
      // Call success callback
      onSuccess(userData);
      
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ submit: 'Failed to create account. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div className="user-registration">
      <div className="registration-header">
        <Shield size={48} color="#4299e1" />
        <h2>Create Your Account</h2>
        <p>Set up your Parent Dashboard access</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">
              <User size={16} />
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              placeholder="Enter your first name"
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <span className="error-text">{errors.firstName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">
              <User size={16} />
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              placeholder="Enter your last name"
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <span className="error-text">{errors.lastName}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">
            <Mail size={16} />
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            disabled
            className="disabled"
          />
          <div className="email-note">This is your login email</div>
        </div>

        <div className="form-group">
          <label htmlFor="password">
            <Key size={16} />
            Create Password
          </label>
          <input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            placeholder="Enter your password"
            className={errors.password ? 'error' : ''}
          />
          {errors.password ? (
            <span className="error-text">{errors.password}</span>
          ) : (
            <div className="password-requirements">
              Password must be at least 8 characters
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">
            <Key size={16} />
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            placeholder="Confirm your password"
            className={errors.confirmPassword ? 'error' : ''}
          />
          {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.agreeToTerms}
              onChange={(e) => handleChange('agreeToTerms', e.target.checked)}
              className={errors.agreeToTerms ? 'error' : ''}
            />
            <span className="checkmark"></span>
            I agree to the <a href="/terms" target="_blank">Terms of Service</a> and <a href="/privacy" target="_blank">Privacy Policy</a>
          </label>
          {errors.agreeToTerms && <span className="error-text">{errors.agreeToTerms}</span>}
        </div>

        {errors.submit && (
          <div className="error-message">
            {errors.submit}
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="secondary-button"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="primary-button"
          >
            {isLoading ? (
              <>
                <div className="loading-spinner"></div>
                Creating Account...
              </>
            ) : (
              <>
                <CheckCircle size={18} />
                Create Account & Continue
              </>
            )}
          </button>
        </div>
      </form>

      <div className="registration-benefits">
        <h4>🎉 What You Get:</h4>
        <ul>
          <li>🔒 Secure access to your Parent Dashboard</li>
          <li>👨‍👩‍👧‍👦 Manage up to 3 child profiles</li>
          <li>📊 Track learning progress and achievements</li>
          <li>🎮 Full access to all educational games</li>
          <li>📧 Account recovery options</li>
        </ul>
      </div>
    </div>
  );
};

export default UserRegistration;


// src/pages/PaidDashboard.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Password Setup Modal Component
const PasswordSetupModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onPasswordSet: () => void;
}> = ({ isOpen, onClose, onPasswordSet }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/set-password', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ password })
      });

      const data = await response.json();
      
      if (data.success) {
        setMessage('Password set successfully!');
        setTimeout(() => {
          onPasswordSet();
          onClose();
        }, 1500);
      } else {
        setMessage(data.error || 'Failed to set password');
      }
    } catch (error) {
      setMessage('Error setting password');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4">Secure Your Account</h3>
        <p className="mb-4">Create a password to secure your premium account.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
              minLength={6}
              placeholder="Enter your password"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
              minLength={6}
              placeholder="Confirm your password"
            />
          </div>
          {message && (
            <div className={`mb-4 p-2 rounded ${
              message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {message}
            </div>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {isLoading ? 'Setting...' : 'Set Password'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Later
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PaidDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState('');

  const setup = searchParams.get('setup');
  const plan = searchParams.get('plan');
  const success = searchParams.get('success');
  const paymentSuccess = searchParams.get('payment_success');
  const sessionId = searchParams.get('session_id');

  console.log('💰 PaidDashboard loaded:', { user, setup, plan, success, paymentSuccess, sessionId });

  // Handle post-payment registration and password setup
  useEffect(() => {
    const handlePostPayment = async () => {
      if (paymentSuccess === 'true' && sessionId) {
        setPaymentProcessing(true);
        setWelcomeMessage('🎉 Welcome to your premium dashboard!');
        
        try {
          // Complete the registration after payment
          const response = await fetch('/api/auth/complete-registration', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId })
          });

          const result = await response.json();
          
          if (result.success) {
            // Update local storage with new user data
            if (result.token) {
              localStorage.setItem('token', result.token);
              localStorage.setItem('user', JSON.stringify(result.user));
            }
            
            // Show password setup if needed
            if (result.requiresPassword) {
              setShowPasswordModal(true);
            }
            
            // Show success message
            setWelcomeMessage(`🎉 Welcome to ${result.user?.subscription?.plan || 'premium'} access!`);
          } else {
            console.error('Payment completion failed:', result.message);
            setWelcomeMessage('Payment processed! Some features may take a moment to activate.');
          }
        } catch (error) {
          console.error('Error completing payment:', error);
          setWelcomeMessage('Payment processed! Loading your premium features...');
        } finally {
          setPaymentProcessing(false);
        }
      }
    };

    handlePostPayment();
  }, [paymentSuccess, sessionId]);

  // Handle password setup completion
  const handlePasswordSet = () => {
    setWelcomeMessage('✅ Account secured! Enjoy your premium access.');
    // Refresh to get updated user state
    setTimeout(() => window.location.reload(), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Premium Dashboard
              </h1>
              {welcomeMessage && (
                <p className="text-green-600 mt-1">{welcomeMessage}</p>
              )}
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <span className="text-sm text-gray-600">
                  Welcome, {user.name || user.email}!
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Section */}
          <div className="bg-white overflow-hidden shadow rounded-lg mb-6">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-semibold mb-4">Welcome to Premium Access!</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800">🎮 All Games Unlocked</h3>
                  <p className="text-sm text-blue-600 mt-2">Access our complete library of educational games</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800">📊 Progress Tracking</h3>
                  <p className="text-sm text-green-600 mt-2">Monitor your child's learning journey</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800">🔒 Premium Support</h3>
                  <p className="text-sm text-purple-600 mt-2">Get priority help from our education team</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Access Games */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-semibold mb-4">Quick Start Games</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button 
                  className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-gray-400 transition-colors"
                  onClick={() => navigate('/activities')}
                >
                  <div className="text-2xl mb-2">🧩</div>
                  <div className="font-medium">Pattern Puzzles</div>
                  <div className="text-sm text-gray-600 mt-1">Develop logical thinking</div>
                </button>
                
                <button 
                  className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-gray-400 transition-colors"
                  onClick={() => navigate('/activities')}
                >
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="font-medium">Memory Match</div>
                  <div className="text-sm text-gray-600 mt-1">Boost memory skills</div>
                </button>
                
                <button 
                  className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-gray-400 transition-colors"
                  onClick={() => navigate('/activities')}
                >
                  <div className="text-2xl mb-2">🔢</div>
                  <div className="font-medium">Math Adventures</div>
                  <div className="text-sm text-gray-600 mt-1">Learn numbers & counting</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Loading Overlay */}
      {paymentProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p>Activating your premium features...</p>
          </div>
        </div>
      )}

      {/* Password Setup Modal */}
      <PasswordSetupModal 
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onPasswordSet={handlePasswordSet}
      />
    </div>
  );
};

export default PaidDashboard;

// src/components/PricingCards.tsx - ISOLATED STYLING FIX
// ONLY CSS CLASSES CHANGED - ALL FUNCTIONALITY PRESERVED
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subscriptionService } from '../services/SubscriptionService';
import { useAuth } from '../contexts/AuthContext';

const PricingCards: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [showEmailModal, setShowEmailModal] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [emailLoading, setEmailLoading] = useState<boolean>(false);

  // PRESERVE ALL EXISTING FUNCTIONALITY - ONLY STYLING CHANGES BELOW

  const handleFreePlan = (): void => {
    console.log('📧 Showing email modal for free plan');
    setShowEmailModal(true);
  };

  const handleEmailSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (!email) return;

    setEmailLoading(true);
    try {
      console.log('Email captured for free plan:', email);
      
      setTimeout(() => {
        setEmailLoading(false);
        setShowEmailModal(false);
        setEmail('');
        navigate('/free-dashboard');
      }, 1000);
      
    } catch (error) {
      console.error('Error capturing email:', error);
      setEmailLoading(false);
    }
  };

  const handleSubscription = async (plan: string): Promise<void> => {
    setLoading(plan);
    try {
      const session = await subscriptionService.createCheckoutSession(plan);
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an issue starting your subscription. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    // ONLY CHANGING TAILWIND CLASSES - NO LOGIC CHANGES
    <div className="py-12 bg-white"> {/* Changed from py-16 bg-gradient */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Changed max-width */}
        {/* Header - compact styling */}
        <div className="text-center mb-8"> {/* Reduced margin */}
          <h2 className="text-3xl font-bold text-gray-900 mb-3"> {/* Smaller text */}
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto"> {/* Compact text */}
            Start building your child's bilingual cognitive skills today with our weekly program
          </p>
        </div>

        {/* Pricing Cards - compact layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"> {/* Tighter spacing */}
          
          {/* Free Plan - compact styling */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 relative"> {/* Reduced padding */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free Plan</h3> {/* Smaller */}
              <p className="text-gray-600 mb-4 text-sm">Perfect for getting started</p> {/* Compact */}
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$0</span> {/* Smaller */}
                <span className="text-gray-600">/month</span>
              </div>

              <ul className="space-y-2 text-left mb-6 text-sm"> {/* Tighter spacing, smaller text */}
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Access to free games</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Sample activities</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Basic resources</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Limited content access</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Community support</span>
                </li>
              </ul>

              <button
                onClick={handleFreePlan}
                disabled={loading !== null}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded border border-gray-300 transition-colors disabled:opacity-50 text-sm" {/* Compact button */}
              >
                {loading === 'free' ? 'Loading...' : 'Get Started Free'}
              </button>
            </div>
          </div>

          {/* Parent Plan - compact */}
          <div className="bg-white rounded-lg shadow-lg border-2 border-blue-500 p-6 relative"> {/* Reduced padding */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium"> {/* Smaller badge */}
                MOST POPULAR
              </span>
            </div>
            
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Parent Plan</h3>
              <p className="text-gray-600 mb-4 text-sm">Most popular for families</p>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$7.99</span>
                <span className="text-gray-600">/month</span>
              </div>

              <ul className="space-y-2 text-left mb-6 text-sm">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Weekly bilingual lesson plans</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Printable cognitive worksheets</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Executive function activities</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Memory & attention games</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Bilingual story builder</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Progress tracking</span>
                </li>
              </ul>

              <button
                onClick={() => handleSubscription('parent')}
                disabled={loading !== null}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 text-sm"
              >
                {loading === 'parent' ? 'Loading...' : 'Start with $7.99/month'}
              </button>
              <p className="text-xs text-gray-500 mt-2">7-day free trial • Cancel anytime</p> {/* Smaller */}
            </div>
          </div>

          {/* Teacher Plan - compact */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 relative">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Teacher Plan</h3>
              <p className="text-gray-600 mb-4 text-sm">Perfect for classrooms & tutors</p>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">$14.99</span>
                <span className="text-gray-600">/month</span>
              </div>

              <ul className="space-y-2 text-left mb-6 text-sm">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Everything in Parent Plan</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Multiple student profiles</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Classroom management</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Progress reports</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Teacher resources</span>
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✅</span>
                  <span className="text-gray-700">Priority support</span>
                </li>
              </ul>

              <button
                onClick={() => handleSubscription('teacher')}
                disabled={loading !== null}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 text-sm"
              >
                {loading === 'teacher' ? 'Loading...' : 'Start with $14.99/month'}
              </button>
              <p className="text-xs text-gray-500 mt-2">Perfect for classrooms & tutors</p>
            </div>
          </div>
        </div>

        {/* Footer - compact */}
        <div className="text-center mt-8">
          <p className="text-gray-600 text-xs"> {/* Smaller footer */}
            🔒 Secure payment powered by Stripe. Family Plan subscribers get immediate Parent Dashboard access.
          </p>
        </div>

        {/* Email Modal - unchanged functionality */}
        {showEmailModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4"> {/* Slightly smaller */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">Start Your Free Journey! 🎉</h3> {/* Smaller */}
              <p className="text-gray-600 mb-4 text-sm"> {/* Compact text */}
                Get instant access to free cognitive games and weekly learning tips.
              </p>
              
              <form onSubmit={handleEmailSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" {/* Compact input */}
                />
                <button
                  type="submit"
                  disabled={emailLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors disabled:opacity-50 text-sm" {/* Compact button */}
                >
                  {emailLoading ? 'Getting Access...' : 'Get Free Access'}
                </button>
              </form>
              
              <button
                onClick={() => setShowEmailModal(false)}
                className="w-full mt-3 text-gray-600 hover:text-gray-800 text-xs" {/* Smaller */}
              >
                Maybe later
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingCards;

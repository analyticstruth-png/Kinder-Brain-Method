// src/components/GetStartedModal.tsx
import React, { useState } from 'react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanSelected: (plan: 'free' | 'parent' | 'teacher', email: string) => void;
}

const GetStartedModal: React.FC<GetStartedModalProps> = ({ 
  isOpen, 
  onClose, 
  onPlanSelected 
}) => {
  const [email, setEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'parent' | 'teacher'>('free');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      await onPlanSelected(selectedPlan, email);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-4">Get Started</h2>
        <p className="text-gray-600 mb-6">Choose your plan and enter your email to continue</p>
        
        <form onSubmit={handleSubmit}>
          {/* Plan Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Choose Your Plan</label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedPlan('free')}
                className={`w-full p-4 border rounded-lg text-left transition-colors ${
                  selectedPlan === 'free' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-semibold">Free Plan</div>
                <div className="text-sm text-gray-600">Access to limited games + milestone checklist</div>
                <div className="text-lg font-bold mt-2">Free</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlan('parent')}
                className={`w-full p-4 border rounded-lg text-left transition-colors ${
                  selectedPlan === 'parent' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-semibold">Parent Plan</div>
                <div className="text-sm text-gray-600">Full access to all educational games</div>
                <div className="text-lg font-bold mt-2">$7.99/month</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlan('teacher')}
                className={`w-full p-4 border rounded-lg text-left transition-colors ${
                  selectedPlan === 'teacher' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-semibold">Teacher Plan</div>
                <div className="text-sm text-gray-600">Classroom tools + progress tracking</div>
                <div className="text-lg font-bold mt-2">$12.99/month</div>
              </button>
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isLoading || !email}
              className="flex-1 bg-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Continuing...' : 'Continue'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GetStartedModal;

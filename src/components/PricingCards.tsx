import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Star, Zap, Crown } from 'lucide-react';

const PricingCards: React.FC = () => {
  const navigate = useNavigate();

  const scrollToEmailCapture = () => {
    const emailSection = document.getElementById('email-capture');
    if (emailSection) {
      emailSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleParentCheckout = () => {
    navigate('/checkout?plan=parent');
  };

  const handleTeacherCheckout = () => {
    navigate('/checkout?plan=teacher');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          TEST - Beautiful Pricing Cards
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Free Plan - BLUE GRADIENT */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-blue-400 overflow-hidden transform transition-all duration-300 hover:scale-105">
          <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 p-6 text-white">
            <div className="text-center">
              <Star className="w-8 h-8 mx-auto mb-3" />
              <h3 className="text-2xl font-bold mb-1">Free</h3>
              <div className="flex items-baseline justify-center mb-1">
                <span className="text-3xl font-bold">$0</span>
              </div>
              <p className="text-white/90 text-sm">Perfect for getting started</p>
            </div>
          </div>
          <div className="p-6">
            <button 
              onClick={scrollToEmailCapture}
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Get Started Free
            </button>
          </div>
        </div>

        {/* Parent Plan - PURPLE GRADIENT */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-purple-400 overflow-hidden transform scale-105 -mt-2">
          <div className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 p-6 text-white relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                Most Popular
              </span>
            </div>
            <div className="text-center mt-4">
              <Zap className="w-8 h-8 mx-auto mb-3" />
              <h3 className="text-2xl font-bold mb-1">Parent</h3>
              <div className="flex items-baseline justify-center mb-1">
                <span className="text-3xl font-bold">$9.99</span>
                <span className="text-sm ml-1 opacity-90">/month</span>
              </div>
              <p className="text-white/90 text-sm">Complete home learning</p>
            </div>
          </div>
          <div className="p-6">
            <button 
              onClick={handleParentCheckout}
              className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white py-3 rounded-xl font-semibold hover:brightness-110 transition-all"
            >
              Choose Parent Plan
            </button>
          </div>
        </div>

        {/* Teacher Plan - ORANGE GRADIENT */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-orange-400 overflow-hidden transform transition-all duration-300 hover:scale-105">
          <div className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 p-6 text-white">
            <div className="text-center">
              <Crown className="w-8 h-8 mx-auto mb-3" />
              <h3 className="text-2xl font-bold mb-1">Teacher</h3>
              <div className="flex items-baseline justify-center mb-1">
                <span className="text-3xl font-bold">$19.99</span>
                <span className="text-sm ml-1 opacity-90">/month</span>
              </div>
              <p className="text-white/90 text-sm">Classroom access</p>
            </div>
          </div>
          <div className="p-6">
            <button 
              onClick={handleTeacherCheckout}
              className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white py-3 rounded-xl font-semibold hover:brightness-110 transition-all"
            >
              Choose Teacher Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCards;

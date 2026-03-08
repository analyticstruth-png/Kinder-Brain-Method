import React, { useState } from 'react';
import { Check, Star, Users, Award } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary';
  stripePriceId?: string;
}

const PricingCards: React.FC = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState('');

  const handleFreeSignup = () => {
    console.log('📧 Free signup with email:', email);
    
    if (email && email.includes('@')) {
      // Store free user data
      const freeUserData = {
        email: email,
        accessDate: new Date().toISOString(),
        isFreeUser: true,
        plan: 'explorer'
      };
      
      localStorage.setItem('freeUser', JSON.stringify(freeUserData));
      console.log('💾 Free user data stored');
      
      // Store free user data and redirect
const freeUserData = {
  email: email,
  accessDate: new Date().toISOString(),
  isFreeUser: true,
  plan: 'explorer'
};

localStorage.setItem('freeUser', JSON.stringify(freeUserData));
console.log('💾 Free user data stored');

// Redirect to appropriate dashboard
if (planId === 'free') {
  window.location.href = '/free-dashboard';
} else {
  window.location.href = '/parent-dashboard';
}
      window.location.href = '/free-dashboard';
    } else {
      alert('Please enter a valid email address');
    }
  };

  const handleSubscription = async (planId: string, stripePriceId?: string) => {
    console.log('🎯 Handling subscription for plan:', planId);
    
    if (planId === 'free') {
      // For free plan, show email capture modal
      console.log('📧 Showing email modal for free plan');
      setShowEmailModal(true);
      return;
    }
    
    // For paid plans, use Stripe
    if (stripePriceId) {
      setLoading(planId);
      try {
        console.log('💳 Redirecting to Stripe checkout');
        // For paid plans, redirect to Stripe checkout
setLoading(planId);
try {
  console.log('💳 Redirecting to Stripe checkout for plan:', planId);
  window.location.href = `http://localhost:3001/api/create-checkout-session?priceId=${stripePriceId}`;
} catch (error) {
  console.error('Stripe error:', error);
  setLoading(null);
}
      } catch (error) {
        console.error('Stripe error:', error);
        setLoading(null);
      }
    }
  };

  const plans: PricingPlan[] = [
    {
      id: 'free',
      name: 'Explorer',
      price: 'FREE',
      period: 'forever',
      description: 'Perfect for trying out our educational games',
      features: [
        'HonorRollers Demo (Limited)',
        '3 Cognitive Games',
        'Basic Memory Match',
        'Printable Worksheets',
        'Community Access',
        'Email Support'
      ],
      buttonText: 'Start Learning Free',
      buttonVariant: 'secondary'
    },
    {
      id: 'family',
      name: 'Family Plan',
      price: '$7.99',
      period: 'per month',
      description: 'Best for homeschooling families - Full Access!',
      stripePriceId: import.meta.env.VITE_STRIPE_PARENT_PRICE_ID,
      features: [
        'Full HonorRollers Game',
        'All Cognitive Games (8+)',
        'Progress Tracking',
        'Family Account (up to 3 kids)',
        'Parent Dashboard',
        'Learning Analytics',
        'Priority Email Support'
      ],
      popular: true,
      buttonText: 'Get Full Access',
      buttonVariant: 'primary'
    }
  ];

  return (
    <div className="pricing-section">
      <div className="pricing-header">
        <div className="pricing-badge">
          <span>Start Your Learning Journey</span>
        </div>
        <h2>Choose Your Plan</h2>
        <p>Try our games for free or unlock the full experience with our Family Plan</p>
      </div>

      <div className="pricing-cards-grid">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={`pricing-card ${plan.popular ? 'popular' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">
                <Users size={16} />
                Most Popular
              </div>
            )}

            <div className="plan-header">
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">/{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>
            </div>

            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index} className="feature-item">
                  <Check size={18} className="feature-icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscription(plan.id, plan.stripePriceId)}
              disabled={loading === plan.id}
              className={`pricing-button ${plan.buttonVariant} ${loading === plan.id ? 'loading' : ''}`}
            >
              {loading === plan.id ? (
                <>
                  <div className="loading-spinner"></div>
                  Processing...
                </>
              ) : (
                plan.buttonText
              )}
            </button>

            {plan.id === 'free' && (
              <div className="plan-note">
                No credit card required • Start instantly
              </div>
            )}
            {plan.id === 'family' && (
              <div className="plan-note">
                🔒 Secure payment • Cancel anytime
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Email Capture Modal for Free Plan */}
      {showEmailModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Start Your Free Learning Journey! 🎮</h3>
              <button 
                onClick={() => setShowEmailModal(false)}
                className="modal-close"
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>Enter your email to get instant access to free games and cognitive activities:</p>
              <div className="email-input-group">
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="email-input"
                />
                <button 
                  onClick={handleFreeSignup}
                  className="email-submit-button"
                >
                  Get Free Access 🚀
                </button>
              </div>
              <div className="email-benefits">
                <div className="benefit-item">✅ Instant access to 3 games</div>
                <div className="benefit-item">✅ Printable worksheets</div>
                <div className="benefit-item">✅ Perfect for ages 3-12</div>
                <div className="benefit-item">✅ No credit card required</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="pricing-footer">
        <div className="guarantee-badge">
          <Award size={20} />
          <span>30-Day Money Back Guarantee on Paid Plans</span>
        </div>
        <p className="security-note">
          🔒 Secure payment powered by Stripe. Family Plan subscribers get immediate Parent Dashboard access.
        </p>
      </div>
    </div>
  );
};

export default PricingCards;


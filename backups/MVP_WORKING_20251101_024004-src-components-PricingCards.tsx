import React, { useState } from 'react';
import { Check, Star, Users, BookOpen, Award, Zap, Crown, GamepadIcon, School, Brain } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  originalPrice?: string;
  description: string;
  features: string[];
  popular?: boolean;
  featured?: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'premium';
  stripePriceId?: string;
}

const PricingCards: React.FC = () => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscription = async (planId: string, stripePriceId?: string) => {
    setLoading(planId);
    try {
      if (stripePriceId) {
        // Use existing Stripe products
        window.location.href = `http://localhost:3001/api/create-checkout-session?priceId=${stripePriceId}`;
      } else {
        // For free plan or plans needing new Stripe products
        if (planId === 'free') {
          window.location.href = '/free-dashboard';
        } else {
          alert('This plan is coming soon!');
        }
      }
    } catch (error) {
      console.error('Error starting subscription:', error);
      alert('Error starting subscription. Please try again.');
    } finally {
      setLoading(null);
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
      description: 'Best for homeschooling families',
      stripePriceId: import.meta.env.VITE_STRIPE_PARENT_PRICE_ID, // Replace with actual Stripe price ID
      features: [
        'Full HonorRollers Game',
        'All Cognitive Games (8+)',
        'Progress Tracking',
        'Family Account (up to 3 kids)',
        'Parent Dashboard',
        'Learning Analytics',
        'Priority Email Support',
        'Monthly Progress Reports'
      ],
      popular: true,
      buttonText: 'Start Family Plan',
      buttonVariant: 'primary'
    },
    {
      id: 'educator',
      name: 'Educator Pro',
      price: '$14.99',
      period: 'per month',
      description: 'For teachers & classroom use',
      stripePriceId: 'YOUR_TEACHER_PLAN_PRICE_ID', // Replace with actual Stripe price ID
      features: [
        'Everything in Family Plan',
        'Classroom Management',
        'Student Progress Dashboard',
        'Lesson Plan Integration',
        'Bulk Student Accounts',
        'Teacher Resources',
        'Priority Support',
        'Custom Learning Paths'
      ],
      buttonText: 'Start Educator Pro',
      buttonVariant: 'primary'
    },
    {
      id: 'lifetime',
      name: 'Lifetime Access',
      price: '$299',
      originalPrice: '$599',
      period: 'one-time',
      description: 'Never pay again - ultimate value',
      features: [
        'EVERYTHING Included Forever',
        'Lifetime HonorRollers Access',
        'All Future Games & Updates',
        'Premium Support Forever',
        'Early Beta Access',
        'Custom Feature Requests',
        'Digital Certificate',
        'Founder Member Status'
      ],
      featured: true,
      buttonText: 'Get Lifetime Access',
      buttonVariant: 'premium'
    }
  ];

  const addOns = [
    {
      id: 'ai_pro',
      name: 'Cognitive AI Pro',
      price: '$19.99',
      period: 'per month',
      description: 'Advanced AI-powered learning assistant',
      stripePriceId: 'YOUR_AI_ADDON_PRICE_ID', // Replace with actual Stripe price ID
      features: [
        'Personalized Learning Paths',
        'AI Tutoring Assistant',
        'Advanced Analytics',
        'Custom Game Creation',
        'Progress Predictions',
        '24/7 AI Support'
      ]
    }
  ];

  return (
    <div className="pricing-section">
      <div className="pricing-header">
        <div className="pricing-badge">
          <GamepadIcon size={24} />
          <span>HonorRollers + Cognitive Games</span>
        </div>
        <h2>Choose Your Learning Adventure</h2>
        <p>Perfect for homeschoolers, teachers, and families. Start with free games or unlock the full HonorRollers experience!</p>
      </div>

      <div className="pricing-cards-grid">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={`pricing-card ${plan.popular ? 'popular' : ''} ${plan.featured ? 'featured' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">
                <Users size={16} />
                Most Popular
              </div>
            )}
            
            {plan.featured && (
              <div className="featured-badge">
                <Crown size={16} />
                Best Value
              </div>
            )}

            <div className="plan-header">
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">/{plan.period}</span>
              </div>
              {plan.originalPrice && (
                <div className="original-price">
                  Was <span className="strikethrough">${plan.originalPrice}</span>
                </div>
              )}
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
            {plan.id === 'lifetime' && (
              <div className="plan-note">
                🎉 Save $300+ • Limited time offer
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add-ons Section */}
      <div className="addons-section">
        <h3>Premium Add-ons</h3>
        <div className="addons-grid">
          {addOns.map((addon) => (
            <div key={addon.id} className="addon-card">
              <div className="addon-header">
                <Brain size={20} />
                <h4>{addon.name}</h4>
                <div className="addon-price">
                  {addon.price}<span>/{addon.period}</span>
                </div>
              </div>
              <p className="addon-description">{addon.description}</p>
              <ul className="addon-features">
                {addon.features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscription(addon.id, addon.stripePriceId)}
                className="addon-button"
              >
                Add to Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="pricing-footer">
        <div className="guarantee-badge">
          <Award size={20} />
          <span>30-Day Money Back Guarantee • Cancel Anytime</span>
        </div>
        <p className="security-note">
          🔒 Secure payment powered by Stripe. All plans include access to HonorRollers and cognitive games.
        </p>
      </div>
    </div>
  );
};

export default PricingCards;



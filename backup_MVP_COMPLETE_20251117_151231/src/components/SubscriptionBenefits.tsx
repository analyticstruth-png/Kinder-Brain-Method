import React from 'react';
import { Check, Crown, Users, BarChart3, GamepadIcon, Download, Brain, Zap, FileText, BookOpen } from 'lucide-react';
import './SubscriptionBenefits.css';

const SubscriptionBenefits: React.FC = () => {
  const benefits = [
    { icon: <GamepadIcon size={20} />, text: '8+ Premium Cognitive Games' },
    { icon: <Users size={20} />, text: 'Up to 3 Child Profiles' },
    { icon: <BarChart3 size={20} />, text: 'Detailed Progress Tracking' },
    { icon: <Download size={20} />, text: 'Printable Worksheets & Resources' },
    { icon: <BookOpen size={20} />, text: 'Lesson Plans by Academic Level' },
    { icon: <Crown size={20} />, text: 'Priority Email Support' }
  ];

  return (
    <div className="subscription-benefits">
      <div className="section-header">
        <h2><Crown size={20} /> Family Plan Benefits</h2>
        <span className="active-badge">Active</span>
      </div>

      <div className="benefits-grid">
        {benefits.map((benefit, index) => (
          <div key={index} className="benefit-item">
            <div className="benefit-icon">{benefit.icon}</div>
            <span>{benefit.text}</span>
          </div>
        ))}
      </div>

      {/* Cognitive AI Pro Add-on Section */}
      <div className="ai-pro-section">
        <div className="ai-pro-header">
          <Brain size={24} />
          <h3>Enhance with Cognitive AI Pro</h3>
          <Zap size={16} className="ai-badge" />
        </div>
        
        <div className="ai-features">
          <div className="ai-feature">
            <Check size={16} />
            <span>Personalized learning paths powered by AI</span>
          </div>
          <div className="ai-feature">
            <Check size={16} />
            <span>Adaptive difficulty adjustment</span>
          </div>
          <div className="ai-feature">
            <Check size={16} />
            <span>Advanced progress analytics</span>
          </div>
          <div className="ai-feature">
            <Check size={16} />
            <span>Custom game recommendations</span>
          </div>
        </div>

        <div className="ai-pricing">
          <div className="ai-price">
            <span className="price">+$19.99</span>
            <span className="period">/month</span>
          </div>
          <button className="ai-upgrade-button">
            Add Cognitive AI Pro
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionBenefits;

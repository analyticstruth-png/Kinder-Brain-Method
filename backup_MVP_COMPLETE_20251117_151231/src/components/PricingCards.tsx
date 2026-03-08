// src/components/PricingCards.tsx - EXACT MATCH TO EMAIL CAPTURE STYLING
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subscriptionService } from '../services/SubscriptionService';
import { useAuth } from '../contexts/AuthContext';

const PricingCards: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);

  // Free Plan - scroll to email capture
  const handleFreePlan = (): void => {
    console.log('🎯 Free Plan clicked - scrolling to email capture');
    const emailSection = document.getElementById('email-capture-section');
    if (emailSection) {
      emailSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    } else {
      window.scrollTo({ 
        top: document.body.scrollHeight, 
        behavior: 'smooth' 
      });
    }
  };

  // Stripe subscription
  const handleSubscription = async (plan: string): Promise<void> => {
    setLoading(plan);
    try {
      const session = await subscriptionService.createCheckoutSession(plan);
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error: any) {
      console.error('Stripe checkout failed:', error);
      alert('There was an issue starting your subscription. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    // EXACT SAME GRADIENT AS EMAIL CAPTURE
    <section className="pricing-section" style={{
      padding: '60px 20px',
      background: 'linear-gradient(135deg, #ff9e6d 0%, #6db5ff 100%)'
    }}>
      <div className="email-container" style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header - matching email capture style */}
        <div className="text-center mb-12">
          <h2 style={{
            color: '#4a7a2d',
            marginBottom: '15px',
            fontSize: '2em',
            fontFamily: "'Comic Sans MS', cursive, sans-serif",
            fontWeight: 'bold'
          }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{
            color: '#666',
            fontSize: '1.1em',
            fontFamily: "'Comic Sans MS', cursive, sans-serif",
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Start building your child's bilingual cognitive skills today with our weekly program
          </p>
        </div>

        {/* Pricing Cards - using EXACT same styling as email content box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Free Plan - exact email capture styling */}
          <div className="email-content-box" style={{
            background: 'white',
            padding: '40px',
            borderRadius: '25px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            textAlign: 'center',
            border: '4px solid #ffd700'
          }}>
            <div className="text-center">
              <h3 style={{
                color: '#4a7a2d',
                marginBottom: '15px',
                fontSize: '1.8em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif",
                fontWeight: 'bold'
              }}>Free Plan</h3>
              <p style={{
                color: '#666',
                marginBottom: '30px',
                fontSize: '1.1em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif"
              }}>Perfect for getting started</p>
              
              <div style={{ marginBottom: '30px' }}>
                <span style={{
                  fontSize: '3.5em',
                  fontWeight: 'bold',
                  color: '#4a7a2d'
                }}>$0</span>
                <span style={{
                  color: '#666',
                  fontSize: '1.3em',
                  marginLeft: '8px'
                }}>/month</span>
              </div>

              <ul style={{
                textAlign: 'left',
                marginBottom: '30px',
                padding: '0'
              }}>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Access to free games</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Sample activities</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Basic resources</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Limited content access</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Community support</span>
                </li>
              </ul>

              {/* EXACT SAME BUTTON STYLING AS EMAIL CAPTURE */}
              <button
                onClick={handleFreePlan}
                style={{
                  background: 'linear-gradient(to right, #ff69b4, #ffd700)',
                  color: 'white',
                  border: 'none',
                  padding: '16px 30px',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif",
                  fontSize: '1.1em',
                  width: '100%',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Get Started Free
              </button>
            </div>
          </div>

          {/* Parent Plan - same styling with blue accent */}
          <div className="email-content-box" style={{
            background: 'white',
            padding: '40px',
            borderRadius: '25px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            textAlign: 'center',
            border: '4px solid #6db5ff',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '0',
              left: '50%',
              transform: 'translateX(-50%) translateY(-50%)',
              background: '#6db5ff',
              color: 'white',
              padding: '8px 20px',
              borderRadius: '50px',
              fontSize: '0.9em',
              fontWeight: 'bold',
              fontFamily: "'Comic Sans MS', cursive, sans-serif"
            }}>
              MOST POPULAR
            </div>
            
            <div className="text-center">
              <h3 style={{
                color: '#4a7a2d',
                marginBottom: '15px',
                fontSize: '1.8em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif",
                fontWeight: 'bold'
              }}>Parent Plan</h3>
              <p style={{
                color: '#666',
                marginBottom: '30px',
                fontSize: '1.1em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif"
              }}>Most popular for families</p>
              
              <div style={{ marginBottom: '30px' }}>
                <span style={{
                  fontSize: '3.5em',
                  fontWeight: 'bold',
                  color: '#4a7a2d'
                }}>$7.99</span>
                <span style={{
                  color: '#666',
                  fontSize: '1.3em',
                  marginLeft: '8px'
                }}>/month</span>
              </div>

              <ul style={{
                textAlign: 'left',
                marginBottom: '30px',
                padding: '0'
              }}>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Weekly bilingual lesson plans</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Printable cognitive worksheets</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Executive function activities</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Memory & attention games</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Bilingual story builder</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Progress tracking</span>
                </li>
              </ul>

              <button
                onClick={() => handleSubscription('parent')}
                disabled={loading !== null}
                style={{
                  background: 'linear-gradient(to right, #6db5ff, #4a90e2)',
                  color: 'white',
                  border: 'none',
                  padding: '16px 30px',
                  borderRadius: '50px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif",
                  fontSize: '1.1em',
                  width: '100%',
                  transition: 'transform 0.3s ease',
                  opacity: loading ? '0.6' : '1'
                }}
                onMouseOver={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseOut={(e) => !loading && (e.currentTarget.style.transform = 'scale(1)')}
              >
                {loading === 'parent' ? 'Processing...' : 'Start with $7.99/month'}
              </button>
              <p style={{
                color: '#666',
                fontSize: '0.9em',
                marginTop: '15px',
                fontFamily: "'Comic Sans MS', cursive, sans-serif"
              }}>7-day free trial • Cancel anytime</p>
            </div>
          </div>

          {/* Teacher Plan - same styling with green accent */}
          <div className="email-content-box" style={{
            background: 'white',
            padding: '40px',
            borderRadius: '25px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            textAlign: 'center',
            border: '4px solid #87cefa'
          }}>
            <div className="text-center">
              <h3 style={{
                color: '#4a7a2d',
                marginBottom: '15px',
                fontSize: '1.8em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif",
                fontWeight: 'bold'
              }}>Teacher Plan</h3>
              <p style={{
                color: '#666',
                marginBottom: '30px',
                fontSize: '1.1em',
                fontFamily: "'Comic Sans MS', cursive, sans-serif"
              }}>Perfect for classrooms & tutors</p>
              
              <div style={{ marginBottom: '30px' }}>
                <span style={{
                  fontSize: '3.5em',
                  fontWeight: 'bold',
                  color: '#4a7a2d'
                }}>$14.99</span>
                <span style={{
                  color: '#666',
                  fontSize: '1.3em',
                  marginLeft: '8px'
                }}>/month</span>
              </div>

              <ul style={{
                textAlign: 'left',
                marginBottom: '30px',
                padding: '0'
              }}>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Everything in Parent Plan</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Multiple student profiles</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Classroom management</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Progress reports</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Teacher resources</span>
                </li>
                <li style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '12px',
                  fontSize: '1em',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif"
                }}>
                  <span style={{ color: '#4a7a2d', marginRight: '12px', fontSize: '1.2em' }}>✓</span>
                  <span style={{ color: '#666' }}>Priority support</span>
                </li>
              </ul>

              <button
                onClick={() => handleSubscription('teacher')}
                disabled={loading !== null}
                style={{
                  background: 'linear-gradient(to right, #87cefa, #6db5ff)',
                  color: 'white',
                  border: 'none',
                  padding: '16px 30px',
                  borderRadius: '50px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold',
                  fontFamily: "'Comic Sans MS', cursive, sans-serif",
                  fontSize: '1.1em',
                  width: '100%',
                  transition: 'transform 0.3s ease',
                  opacity: loading ? '0.6' : '1'
                }}
                onMouseOver={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseOut={(e) => !loading && (e.currentTarget.style.transform = 'scale(1)')}
              >
                {loading === 'teacher' ? 'Processing...' : 'Start with $14.99/month'}
              </button>
              <p style={{
                color: '#666',
                fontSize: '0.9em',
                marginTop: '15px',
                fontFamily: "'Comic Sans MS', cursive, sans-serif"
              }}>Perfect for classrooms & tutors</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p style={{
            color: 'white',
            fontSize: '0.9em',
            fontFamily: "'Comic Sans MS', cursive, sans-serif"
          }}>
            🔒 Secure payment powered by Stripe. Family Plan subscribers get immediate Parent Dashboard access.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingCards;

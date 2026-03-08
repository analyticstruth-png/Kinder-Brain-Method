import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import GetStartedModal from '../components/GetStartedModal';
import MemoryMatch from '../components/MemoryMatch';
import './Landing.css';

const Landing: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showGetStartedModal, setShowGetStartedModal] = useState(true); // FORCED VISIBLE
  const [initialPlan, setInitialPlan] = useState<'free' | 'parent' | 'teacher'>('free');
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const plansSectionRef = useRef<HTMLDivElement>(null);

  const { user } = useAuth();

    // Add global button click listener for debugging
  React.useEffect(() => {
    const handleButtonClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest('button')?.textContent?.includes('Start Free') || 
          target.closest('button')?.textContent?.includes('Subscribe now') ||
          target.closest('button')?.textContent?.includes('Get started') ||
          target.closest('button')?.textContent?.includes('Unlock All Games')) {
        console.log("🎯 DOM BUTTON CLICK DETECTED:", target.textContent?.trim());
        console.log("🎯 Button element:", target.closest('button'));
      }
    };

    document.addEventListener('click', handleButtonClick);
    return () => document.removeEventListener('click', handleButtonClick);
  }, []);

    // Debug modal state changes
  React.useEffect(() => {
    console.log("🔵 MODAL STATE CHANGED:", {
      showGetStartedModal,
      initialPlan
    });
    
    // Log to see if this effect runs when buttons are clicked
    if (showGetStartedModal) {
      console.log("🎯 MODAL SHOULD BE VISIBLE NOW!");
      console.log("🎯 Checking DOM for modal element...");
      // Check if modal element exists in DOM
      setTimeout(() => {
        const modal = document.querySelector('[class*="fixed inset-0"]');
        console.log("🎯 Modal element found:", !!modal);
        if (modal) {
          console.log("🎯 Modal styles:", window.getComputedStyle(modal));
        }
      }, 100);
    }
  }, [showGetStartedModal, initialPlan]);

  const handleFreeSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/free-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('authToken', data.token);
        setMessage('ðŸŽ‰ Check your email for access to free games!');
        setEmail('');
        
        // Trigger PDF download
        triggerDownload();
        
        // Redirect to free dashboard after brief delay
        window.location.href = '/free-dashboard';
      return; // Stop execution
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || 'An error occurred');
      }
    } catch (error: any) {
      setMessage(error.message || 'Failed to sign up. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const triggerDownload = () => {
    const a = document.createElement('a');
    a.href = '/checklist-age-milestones.pdf';
    a.download = 'Age-Milestone-Checklist.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const scrollToPlans = () => {
    plansSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const openGetStartedModal = (plan: 'free' | 'parent' | 'teacher' = 'free') => {
    console.log("🟢 Opening GetStartedModal for plan:", plan);
    setInitialPlan(plan);
    setShowGetStartedModal(true);
    console.log("🟢 Modal state set to true");
  };

  const handleFreeGames = () => {
    openGetStartedModal('free');
  };

  const handleBlogNavigation = (slug: string) => {
    navigate(`/blog/${slug}`);
  };

  // Make pricing boxes clickable
  const handlePricingBoxClick = (plan: 'free' | 'parent' | 'teacher') => {
    if (plan === 'free') {
      handleFreeGames();
    } else {
      openGetStartedModal(plan);
    }
  };

  return (
    <div className="landing-page">
      {/* Schema markup for SEO */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "Kinder Brain Development",
            "description": "Cognitive development games and activities for children that build executive function, memory, and problem-solving skills through play.",
            "url": "https://kinderbraindev.com",
            "logo": "https://kinderbraindev.com/logo.png",
            "sameAs": [],
            "offers": {
              "@type": "AggregateOffer",
              "offerCount": 3,
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Free Plan",
                  "price": "0",
                  "priceCurrency": "USD"
                },
                {
                  "@type": "Offer",
                  "name": "Parent Plan",
                  "price": "7.99",
                  "priceCurrency": "USD",
                  "priceValidUntil": "2025-12-31"
                },
                {
                  "@type": "Offer",
                  "name": "Teacher Plan",
                  "price": "14.99",
                  "priceCurrency": "USD",
                  "priceValidUntil": "2025-12-31"
                }
              ]
            }
          })
        }}
      />

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">ðŸŒŸ Kinder Brain Development</h1>
            <p className="hero-subtitle">
              Unlock your child's learning potential with <strong>15-minute daily brain games</strong> that build focus, memory, and problem-solving.
            </p>
            <button onClick={scrollToPlans} className="cta-button hero-cta">ðŸŽ® Try Free Today</button>
          </div>

          <div className="hero-media">
            <div className="video-testimonial-wrapper">
              {/* Video Container */}
              <div className="video-container">
                <div className="video-wrapper">
                  <video
                    ref={videoRef}
                    className="demo-video"
                    controls
                    muted
                    playsInline
                    autoPlay
                    loop
                  >
                    <source src="/intro_video_done.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              {/* Testimonial Bubble */}
              <div className="testimonial-bubble">
                <p className="testimonial-intro">
                  Watch how everyday moments turn into <strong>cognitive adventures</strong> that build memory, focus, and problem-solving skills while having FUN!
                </p>
                <div className="testimonial-divider"></div>
                <p className="testimonial-text">
                  "This is my 3-year-old Lucia playing Memory Match with her 5-year-old sister Sofia helping. 
                  They're laughing, sharing and best of all, LEARNING! ðŸ’•"
                </p>
                <div className="testimonial-author">
                  <span className="author-name">- Maria, Parent</span>
                  <span className="author-emoji">ðŸ‘©â€ðŸ‘§â€ðŸ‘§</span>
                </div>
                <div className="testimonial-divider"></div>
                <p className="cta-invite-bubble">
                  Join thousands of parents who are already turning screen time into <strong>brain time</strong>! 
                  Your child's learning adventure starts here. ðŸš€
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-cta-bottom">
          <form onSubmit={handleFreeSignup} className="signup-box">
            <input
              type="email"
              placeholder="Your email â†’ Get 4 Free Games + Checklist"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="email-input"
            />
            <button type="submit" disabled={isLoading} className="submit-btn">
              {isLoading ? 'Sending...' : 'Start Learning Now! âžœ'}
            </button>
          </form>
          {message && <div className="message">{message}</div>}
        </div>
      </header>

      {/* MEMORY MATCH GAME SECTION */}
      <section className="content-box welcome-box">
        <h2>ðŸŽ® Play Memory Match - Our Most Popular Game!</h2>
        <p>Experience how learning feels like play. Try our signature memory game right here!</p>
        
        <div className="game-container">
          <MemoryMatch />
        </div>

        <div className="play-cta">
          <p>Love this game? Get 50+ more cognitive games with full access!</p>
          <button onClick={() => openGetStartedModal('parent')} className="btn btn-primary">
    Unlock All Games - $7.99/month
  </button>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="content-box">
        <h2>ðŸš€ Why Kinder Brain Development?</h2>
        <p>Traditional homeschooling teaches <strong>what</strong> to learn (facts, skills) but misses the <strong>how</strong> to learn (executive function, metacognition). Our program builds the brain architecture that makes all learning easier.</p>
      </section>

      {/* GAP ANALYSIS */}
      <section className="content-box gap-analysis">
        <h2>ðŸ” What's Missing in Traditional Education?</h2>
        <div className="module-grid">
          <div className="module-card">
            <span className="icon">ðŸ“–</span>
            <h3>Reading</h3>
            <p>Misses comprehension, inference & working memory development</p>
          </div>
          <div className="module-card">
            <span className="icon">ðŸ”¢</span>
            <h3>Math</h3>
            <p>Misses logical reasoning & systematic problem-solving skills</p>
          </div>
          <div className="module-card">
            <span className="icon">ðŸŒ</span>
            <h3>Science</h3>
            <p>Misses hypothesis testing & critical thinking development</p>
          
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* COGNITIVE MODULES */}
      <section className="content-box">
        <h2>ðŸ§  Core Program Modules</h2>
        <div className="cognitive-skills-grid">
          <div className="skill-card">âš¡ Executive Function</div>
          <div className="skill-card">ðŸ’¬ Language & Listening</div>
          <div className="skill-card">ðŸ”¢ Early Math Cognition</div>
          <div className="skill-card">ðŸ‘€ Visual-Spatial Reasoning</div>
          <div className="skill-card">âœï¸ Fine Motor Skills</div>
          <div className="skill-card">â¤ï¸ Social-Emotional Cognition
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="content-box benefits">
        <h2>ðŸŽ¯ Benefits & Outcomes</h2>
        <ul className="benefits-list">
          <li>âš¡ Faster learning & stronger memory retention</li>
          <li>ðŸ§© Improved problem-solving and critical thinking skills</li>
          <li>ðŸ‘€ Longer attention spans and better focus</li>
          <li>ðŸŒŸ Academic readiness and confidence boost</li>
        </ul>
      </section>

      {/* PROGRAM STRUCTURE */}
      <section className="content-box">
        <h2>ðŸ“Š Program Structure</h2>
        <div className="program-structure">
          <div className="structure-item">âœ”ï¸ 15 minutes daily</div>
          <div className="structure-item">âœ”ï¸ Weekly themed activities</div>
          <div className="structure-item">âœ”ï¸ Printable worksheets & games</div>
          <div className="structure-item">âœ”ï¸ Parent dashboard & progress tracking
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section ref={plansSectionRef} className="content-box pricing-section">
        <h2>ðŸ’¡ Plans & Pricing</h2>
        <div className="pricing-grid">
          {/* Free Plan - Clickable Box */}
          <div 
            className="pricing-card free-plan"
            onClick={() => handlePricingBoxClick('free')}
            style={{ cursor: 'pointer' }}
          >
            <h3>ðŸŒ± Free Plan</h3>
            <p>Try sample brain games and activities together.</p>
            <div className="plan-features">
              <ul>
                <li>Sample Brain Games</li>
                <li>Basic Activities</li>
                <li>Limited Access</li>
              </ul>
            </div>
            <button onClick={() => { alert("Button clicked!"); openGetStartedModal('free'); }} className="btn btn-free">
    Start Free
  </button>
          </div>

          {/* Parent Plan - Clickable Box */}
          <div 
            className="pricing-card popular"
            onClick={() => handlePricingBoxClick('parent')}
            style={{ cursor: 'pointer' }}
          >
            <div className="popular-badge">MOST POPULAR</div>
            <h3>ðŸš€ Parent Plan</h3>
            <div className="price">$7.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>âœ… 50+ Cognitive Games</li>
                <li>âœ… Printable Worksheets</li>
                <li>âœ… Progress Analytics</li>
                <li>âœ… Multiple Children</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('parent')} className="btn btn-primary">
    Subscribe now
  </button>
          </div>

          {/* Teacher Plan - Clickable Box */}
          <div 
            className="pricing-card teacher-plan"
            onClick={() => handlePricingBoxClick('teacher')}
            style={{ cursor: 'pointer' }}
          >
            <h3>ðŸ« Teacher Plan</h3>
            <div className="price">$14.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>âœ… Everything in Parent Plan</li>
                <li>âœ… Classroom Tools</li>
                <li>âœ… Student Tracking</li>
                <li>âœ… Lesson Planning</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('teacher')} className="btn btn-teacher">
    Get started
  </button>
          
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* BLOG/ARTICLES SECTION */}
      <section className="content-box">
        <h2>ðŸ“š Articles & Parent Guides</h2>
        <div className="blog-grid">
          <div className="blog-card">
            <h3>ðŸ§© Building Executive Function at Home</h3>
            <p>Simple daily activities to improve focus, memory, and self-regulation for your child.</p>
            <button onClick={() => handleBlogNavigation('executive-function')} className="btn btn-free">
              Read More
            </button>
          </div>
          <div className="blog-card">
            <h3>ðŸ“– Reading Beyond Phonics</h3>
            <p>How comprehension and inference make reading fun and effective for young learners.</p>
            <button onClick={() => handleBlogNavigation('reading-comprehension')} className="btn btn-free">
              Read More
            </button>
          </div>
          <div className="blog-card">
            <h3>ðŸ”¢ Early Math Thinking</h3>
            <p>Discover how number sense and patterns shape a child's ability to problem-solve.</p>
            <button onClick={() => handleBlogNavigation('math-skills')} className="btn btn-free">
              Read More
            </button>
          
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="content-box faq-section">
        <h2>â“ Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>How much time is needed daily?</h4>
            <p>Just 15 minutes per day. The activities are designed to be short, engaging, and easy to fit into any schedule.</p>
          </div>
          <div className="faq-item">
            <h4>What ages is this program for?</h4>
            <p>Designed for ages 4â€“10, with adaptable difficulty levels to grow with your child's development.</p>
          </div>
          <div className="faq-item">
            <h4>Do I need any special training?</h4>
            <p>No special training required! All activities come with simple guides and are easy to implement.</p>
          
          {/* AI Pro Add-on */}
          <div
            className="pricing-card add-on-card"
            onClick={() => handlePricingBoxClick('ai-pro')}
            style={{ cursor: 'pointer' }}
          >
            <div className="add-on-badge">ADD-ON</div>
            <h3>🧠 Cognitive AI Pro</h3>
            <div className="price">$19.99<span>/month</span></div>
            <div className="plan-features">
              <ul>
                <li>✓ Personalized learning paths</li>
                <li>✓ Advanced progress analytics</li>
                <li>✓ AI-powered difficulty adjustment</li>
                <li>✓ Custom teaching styles</li>
                <li>✓ Priority feature access</li>
              </ul>
            </div>
            <button onClick={() => openGetStartedModal('ai-pro')} className="btn btn-secondary">
              Add AI Pro Features
            </button>
          </div>
</div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="content-box final-cta">
        <h2>Ready to Start Your Child's Cognitive Adventure?</h2>
        <p>Join thousands of parents who are already transforming screen time into meaningful brain development.</p>
        <div className="cta-buttons">
          <button onClick={handleFreeGames} className="btn btn-outline">
            Try Free Games
          </button>
          <button onClick={() => openGetStartedModal('parent')} className="btn btn-primary">
            Get Full Access
          </button>
        </div>
      </section>

      {/* GET STARTED MODAL */}
      <GetStartedModal
        isOpen={showGetStartedModal}
        onClose={() => setShowGetStartedModal(false)}
        initialPlan={initialPlan}
      />
    </div>
  );
};

export default Landing;





















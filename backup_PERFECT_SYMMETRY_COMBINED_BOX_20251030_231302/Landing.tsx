import { useState, useEffect } from 'react';
import { Brain, Users, BookOpen, Trophy, Eye, Hand, Sparkles, Target, Settings, GraduationCap, BarChart, Megaphone, FileDown, Info, Award, MousePointerClick } from 'lucide-react';
import './Landing.css';
import GetStartedModal from '../components/GetStartedModal';

const Landing = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/activities')
      .then(response => response.json())
      .then(data => {
        setActivities(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading activities:', error);
        setLoading(false);
      });
  }, []);

  const openModal = (plan: string) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleEmailSubmit = () => {
    if (email && email.includes('@')) {
      openModal('free');
    } else {
      alert('Please enter a valid email address');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-text">Loading magical activities...</div>
      </div>
    );
  }

  return (
    <div className="fun-body">
      {/* Simple Hero */}
      <section className="hero-section-simple">
        <div className="hero-content-simple">
          <h1>Welcome to Cognitive Adventures!</h1>
          <p>Unlock Your Child's Learning Potential with Interactive Brain Games</p>
        </div>
      </section>

      {/* Video & Testimonials - COMBINED WHITE BOX */}
      <section className="combined-box-section">
        <div className="combined-box-container">
          <div className="combined-white-box">
            <div className="combined-box-grid">
              {/* Video Side - INSIDE THE WHITE BOX */}
              <div className="combined-video-side">
                <div className="combined-video-content">
                  <h3>See Our Program in Action</h3>
                  <div className="combined-video-wrapper">
                    <video 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      className="combined-video"
                    >
                      <source src="/intro_video_done.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <p className="combined-video-caption">Watch how children engage with our brain-boosting activities</p>
                </div>
              </div>

              {/* Testimonials Side - INSIDE THE SAME WHITE BOX */}
              <div className="combined-testimonials-side">
                <div className="combined-testimonials-content">
                  <h3>What Parents & Teachers Say</h3>
                  <div className="combined-testimonials-grid">
                    <div className="combined-testimonial-card">
                      <div className="combined-testimonial-text">
                        "My 5-year-old asks to play every day! The memory games have noticeably improved her concentration."
                      </div>
                      <div className="combined-testimonial-author">
                        - Sarah M., Homeschool Mom
                      </div>
                    </div>
                    
                    <div className="combined-testimonial-card">
                      <div className="combined-testimonial-text">
                        "As a kindergarten teacher, I've seen remarkable progress in my students' problem-solving skills."
                      </div>
                      <div className="combined-testimonial-author">
                        - Mr. Johnson, Teacher
                      </div>
                    </div>
                    
                    <div className="combined-testimonial-card">
                      <div className="combined-testimonial-text">
                        "The perfect balance of education and entertainment. My kids don't even realize they're learning!"
                      </div>
                      <div className="combined-testimonial-author">
                        - Maria L., Parent of Twins
                      </div>
                    </div>

                    <div className="combined-testimonial-card">
                      <div className="combined-testimonial-text">
                        "Easy to integrate into our homeschool routine. The printable resources are fantastic!"
                      </div>
                      <div className="combined-testimonial-author">
                        - David K., Homeschool Dad
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="email-capture-beautiful">
        <div className="email-container">
          <div className="email-content-box">
            <h2>Ready to Boost Your Child's Brain Power?</h2>
            <p>Get instant access to free memory games and cognitive activities</p>
            <div className="email-form-beautiful">
              <input 
                type="email" 
                placeholder="Enter your email for free access..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleEmailSubmit()}
              />
              <button onClick={handleEmailSubmit}>
                Get Free Games 🎮
              </button>
            </div>
            <div className="email-benefits-beautiful">
              <span>✅ No credit card required</span>
              <span>✅ Instant access</span>
              <span>✅ Perfect for ages 3-12</span>
            </div>
          </div>
        </div>
      </section>

      {/* Original Content - PRESERVED EXACTLY */}
      {/* Welcome Box */}
      <div className="content-box welcome-box">
        <h2>Discover a World of Fun Learning!</h2>
        <p>We complement your homeschool resources to unlock Cognitive Magic in young minds! Our interactive games make learning feel like play.</p>
      </div>

      {/* Fun Elements */}
      <div className="fun-elements">
        <div className="fun-element">✨</div>
        <div className="fun-element">❤️</div>
        <div className="fun-element">✏️</div>
        <div className="fun-element">📚</div>
        <div className="fun-element">🍎</div>
        <div className="fun-element">⚽</div>
      </div>

      {/* Why Choose Our Program */}
      <div className="content-box info-box">
        <h2>Why Choose Our Program?</h2>
        <p>Our program is tailored for homeschooling parents and teachers, making it easy to integrate engaging activities that foster young minds in a structured yet joyful environment.</p>
      </div>

      {/* Comprehensive Cognitive Development Plan */}
      <section id="programs" className="programs-section">
        <h2 className="programs-title">
          <a
            href="/printables/program-overview.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#4a7a2d', textDecoration: 'none' }}
            onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
            onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
          >
            Comprehensive Cognitive Development Plan
          </a>
        </h2>
        <div className="cognitive-skills-grid">
          <div className="skill-card">
            <div className="skill-icon">
              <Brain className="icon" />
            </div>
            <h3>Executive Function</h3>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <BookOpen className="icon" />
            </div>
            <h3>Language & Listening</h3>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <Trophy className="icon" />
            </div>
            <h3>Early Math</h3>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <Eye className="icon" />
            </div>
            <h3>Visual-Spatial</h3>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <Hand className="icon" />
            </div>
            <h3>Fine Motor</h3>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <Users className="icon" />
            </div>
            <h3>Social-Emotional</h3>
          </div>
        </div>
      </section>

      {/* From the Founder */}
      <div className="content-box personal-statement">
        <h2>From the Founder</h2>
        <p>"As a passionate educator and parent, I've seen the spark in children's eyes when learning feels like play. Our Kinder Brain Development Program is my dream to blend structured cognitive development with whimsical fun, helping kids build memory, attention, and problem-solving skills while laughing along the way. Join us on this magical journey!"</p>
        <p className="founder-signature">- Inmet Brunet, Founder</p>
      </div>

      {/* Fun Resources */}
      <section id="resources" className="content-box resources-section">
        <h2>Fun Resources</h2>
        <p>Download printable worksheets, watch tutorial videos, and join our community forum for tips and sharing ideas. Everything is designed to be kid-friendly and parent-approved!</p>
      </section>

      {/* Footer */}
      <footer className="fun-footer">
        <div className="footer-content">
          <h3>Let's Make Learning Magical!</h3>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📸</a>
            <a href="#" className="social-link">📌</a>
            <a href="#" className="social-link">📺</a>
          </div>
          <p>&copy; 2025 Kinder Brain Development. All rights reserved.</p>
        </div>
      </footer>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
        userEmail={email}
      />
    </div>
  );
};

export default Landing;

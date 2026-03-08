// src/components/Footer.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    setNewsletterEmail('');
    alert('🎉 Thanks for subscribing to our newsletter!');
  };

  return (
    <footer className="fun-footer">
      <div className="footer-content">
        <div className="footer-sections">
          {/* Brand Section */}
          <div className="footer-brand">
            <h3>Kinder Brain Development</h3>
            <p>Evidence-based educational resources and activities for early childhood brain development and cognitive growth.</p>
            <div className="social-links">
              <a href="#" aria-label="Follow us on Facebook">📘</a>
              <a href="#" aria-label="Follow us on Instagram">📸</a>
              <a href="#" aria-label="Follow us on Pinterest">📌</a>
              <a href="#" aria-label="Follow us on YouTube">📺</a>
              <a href="#" aria-label="Follow us on Twitter">🐦</a>
            </div>
          </div>

          {/* Resources Section */}
          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/activities">Learning Activities</Link></li>
              <li><Link to="/printables">Free Printables</Link></li>
              <li><Link to="/blog">Educational Blog</Link></li>
              <li><Link to="/teacher-resources">Teaching Resources</Link></li>
              <li><Link to="/research">Research & Evidence</Link></li>
            </ul>
          </div>

          {/* Programs Section */}
          <div className="footer-links">
            <h4>Programs</h4>
            <ul>
              <li><Link to="/programs/parent-plan">Parent Plan ($7.99/mo)</Link></li>
              <li><Link to="/programs/teacher-plan">Teacher Plan ($24.99/mo)</Link></li>
              <li><Link to="/programs/free-resources">Free Resources</Link></li>
              <li><Link to="/programs/homeschool">Homeschool Curriculum</Link></li>
              <li><Link to="/programs/schools">For Schools & Districts</Link></li>
            </ul>
          </div>

          {/* Company Section */}
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          {/* Newsletter Section with CTA */}
          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for new activities, cognitive development tips, and exclusive resources:</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
            <div className="footer-cta">
              <p>Ready to unlock full access?</p>
              <Link to="/pricing" className="upgrade-cta-footer">Upgrade to Parent Plan →</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © 2025 Kinder Brain Development. All rights reserved.
            </div>
            <div className="legal-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookie Policy</Link>
              <Link to="/gdpr">GDPR Compliance</Link>
              <Link to="/accessibility">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

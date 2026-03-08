import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, BookOpen, Mail, User, LogOut, LogIn, UserPlus, ChevronDown, Menu, X } from 'lucide-react';
import './Header/Header.css';

// FIXED Fancy Header - All animations preserved, but Stripe-safe event handling
const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // SAFE navigation function - doesn't interfere with Stripe
  const safeNavigate = (path: string) => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
    // Use React Router navigation without preventing default events
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    safeNavigate('/');
  };

  const toggleDropdown = (menu: string) => {
    setDropdownOpen(dropdownOpen === menu ? null : menu);
  };

  // Render the fancy floating header
  return (
    <>
      {/* Floating Header with Cloud Effect */}
      <div className="floating-header">
        <div className="header-cloud"></div>
        <div className="curved-header-container">
          <h1 className="fun-title">KinderBrainDevelopment</h1>
          <p className="header-subtitle">
            Bilingual Cognitive Skill Training for Ages 3-6
          </p>
        </div>
      </div>

      {/* Floating Navigation Tabs */}
      <div className="floating-tabs">
        <div className="curved-container">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Desktop Navigation */}
          <ul className="nav-tabs">
            <li>
              <Link 
                to="/" 
                className={`tab-button ${location.pathname === '/' ? 'active' : ''}`}
              >
                <Home className="tab-icon" />
                Home
              </Link>
            </li>
            
            <li>
              <Link 
                to="/blog" 
                className={`tab-button ${location.pathname === '/blog' ? 'active' : ''}`}
              >
                <BookOpen className="tab-icon" />
                Blog
              </Link>
            </li>
            
            <li>
              <Link 
                to="/program-pricing" 
                className={`tab-button ${location.pathname === '/program-pricing' ? 'active' : ''}`}
              >
                Pricing
              </Link>
            </li>

            {/* Parent Resources Dropdown */}
            <li className="dropdown-container">
              <button 
                className={`tab-button dropdown-toggle ${dropdownOpen === 'parent' ? 'active' : ''}`}
                onClick={() => toggleDropdown('parent')}
              >
                Parent Resources
                <ChevronDown className="dropdown-arrow" size={16} />
              </button>
              
              {dropdownOpen === 'parent' && (
                <div className="curved-dropdown">
                  <Link 
                    to="/free-dashboard" 
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                  >
                    Free Games
                  </Link>
                  <Link 
                    to="/parent-dashboard" 
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                  >
                    Parent Dashboard
                  </Link>
                  <Link 
                    to="/activities" 
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                  >
                    Activities
                  </Link>
                </div>
              )}
            </li>

            {/* Account Dropdown */}
            <li className="dropdown-container">
              {user ? (
                <>
                  <button 
                    className={`tab-button dropdown-toggle ${dropdownOpen === 'account' ? 'active' : ''}`}
                    onClick={() => toggleDropdown('account')}
                  >
                    <User className="tab-icon" />
                    My Account
                    <ChevronDown className="dropdown-arrow" size={16} />
                  </button>
                  
                  {dropdownOpen === 'account' && (
                    <div className="curved-dropdown">
                      <Link 
                        to={user.role === 'teacher' ? '/teacher-dashboard' : '/parent-dashboard'} 
                        className="dropdown-item"
                        onClick={() => setDropdownOpen(null)}
                      >
                        Dashboard
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="dropdown-item"
                      >
                        <LogOut className="tab-icon" />
                        Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="tab-button"
                  >
                    <LogIn className="tab-icon" />
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="tab-button"
                  >
                    <UserPlus className="tab-icon" />
                    Sign Up
                  </Link>
                </>
              )}
            </li>
          </ul>

          {/* Mobile Menu */}
          <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="mobile-nav-tabs">
              <div className="mobile-section-header">Navigation</div>
              <li>
                <Link 
                  to="/" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Home className="tab-icon" />
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <BookOpen className="tab-icon" />
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  to="/program-pricing" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </Link>
              </li>
              
              <div className="mobile-section-header">Parent Resources</div>
              <li>
                <Link 
                  to="/free-dashboard" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Free Games
                </Link>
              </li>
              <li>
                <Link 
                  to="/parent-dashboard" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Parent Dashboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/activities" 
                  className="mobile-nav-tab"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Activities
                </Link>
              </li>

              <div className="mobile-section-header">Account</div>
              {user ? (
                <>
                  <li>
                    <Link 
                      to={user.role === 'teacher' ? '/teacher-dashboard' : '/parent-dashboard'} 
                      className="mobile-nav-tab"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="tab-icon" />
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <button 
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="mobile-account-button"
                    >
                      <LogOut className="tab-icon" />
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link 
                      to="/login" 
                      className="mobile-nav-tab"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <LogIn className="tab-icon" />
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/register" 
                      className="mobile-nav-tab"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <UserPlus className="tab-icon" />
                      Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;

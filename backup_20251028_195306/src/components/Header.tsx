// src/components/Header.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Brain, Home, BookOpen, Mail, User, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Main Header with Title */}
      <div className="floating-header">
        <div className="header-cloud"></div>
        <div className="curved-header-container">
          <h1 className="fun-title">Kinder Brain Development</h1>
          <p className="header-subtitle">Where Play Builds Brighter Minds! 🧠✨</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="floating-tabs">
        <div className="curved-container">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>

          {/* Desktop Navigation */}
          <ul className="nav-tabs">
            <li>
              <button 
                className="tab-button"
                onClick={() => handleNavigation('/')}
              >
                <Home className="tab-icon" />
                Home
              </button>
            </li>
            <li>
              <button 
                className="tab-button"
                onClick={() => handleNavigation('/blog')}
              >
                <BookOpen className="tab-icon" />
                Blog
              </button>
            </li>
            <li>
              <button 
                className="tab-button"
                onClick={() => handleNavigation('/contact')}
              >
                <Mail className="tab-icon" />
                Contact
              </button>
            </li>
            <li className="dropdown-container">
              <button 
                className={`tab-button dropdown-toggle ${activeDropdown === 'parent' ? 'active' : ''}`}
                onClick={() => toggleDropdown('parent')}
              >
                <User className="tab-icon" />
                Parent Hub
                <ChevronDown className="dropdown-arrow" />
              </button>
              {activeDropdown === 'parent' && (
                <div className="curved-dropdown">
                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigation('/free-dashboard')}
                  >
                    Free Games
                  </button>
                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigation('/parent-dashboard')}
                  >
                    Parent Dashboard
                  </button>
                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigation('/activities')}
                  >
                    Activities
                  </button>
                </div>
              )}
            </li>
            
            {/* Account Dropdown */}
            <li className="dropdown-container">
              <button 
                className={`tab-button dropdown-toggle ${activeDropdown === 'account' ? 'active' : ''}`}
                onClick={() => toggleDropdown('account')}
              >
                <User className="tab-icon" />
                Account
                <ChevronDown className="dropdown-arrow" />
              </button>
              {activeDropdown === 'account' && (
                <div className="curved-dropdown">
                  {user ? (
                    <>
                      <div className="dropdown-item" style={{fontWeight: 'bold', background: 'none', border: 'none'}}>
                        Hi, {user.email}
                      </div>
                      <button 
                        className="dropdown-item"
                        onClick={() => handleNavigation(user.role === 'teacher' ? '/teacher-dashboard' : '/parent-dashboard')}
                      >
                        Dashboard
                      </button>
                      <button 
                        className="dropdown-item"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        className="dropdown-item"
                        onClick={() => handleNavigation('/login')}
                      >
                        Login
                      </button>
                      <button 
                        className="dropdown-item"
                        onClick={() => handleNavigation('/register')}
                      >
                        Register
                      </button>
                    </>
                  )}
                </div>
              )}
            </li>
          </ul>

          {/* Mobile Menu */}
          <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="mobile-nav-tabs">
              <li className="mobile-section-header">Navigation</li>
              <li>
                <button onClick={() => handleNavigation('/')}>
                  <Home className="tab-icon" />
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/blog')}>
                  <BookOpen className="tab-icon" />
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/contact')}>
                  <Mail className="tab-icon" />
                  Contact
                </button>
              </li>
              <li className="mobile-section-header">Parent Hub</li>
              <li>
                <button onClick={() => handleNavigation('/free-dashboard')}>
                  Free Games
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/parent-dashboard')}>
                  Parent Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigation('/activities')}>
                  Activities
                </button>
              </li>
              
              <li className="mobile-section-header">Account</li>
              {user ? (
                <>
                  <li>
                    <button className="mobile-account-button" style={{fontWeight: 'bold'}}>
                      Hi, {user.email}
                    </button>
                  </li>
                  <li>
                    <button 
                      className="mobile-account-button"
                      onClick={() => handleNavigation(user.role === 'teacher' ? '/teacher-dashboard' : '/parent-dashboard')}
                    >
                      Dashboard
                    </button>
                  </li>
                  <li>
                    <button 
                      className="mobile-account-button"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <button 
                      className="mobile-account-button"
                      onClick={() => handleNavigation('/login')}
                    >
                      Login
                    </button>
                  </li>
                  <li>
                    <button 
                      className="mobile-account-button"
                      onClick={() => handleNavigation('/register')}
                    >
                      Register
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;

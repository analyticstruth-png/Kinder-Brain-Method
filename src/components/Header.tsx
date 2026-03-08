import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  User, LogOut, LogIn, UserPlus, ChevronDown,
  Menu, X, Home, Book, Mail, Star, Zap, GamepadIcon
} from 'lucide-react';
import AuthModal from './Auth/AuthModal';
import './Header/Header.css';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const safeNavigate = (path: string) => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    safeNavigate('/');
  };

  const toggleDropdown = (menu: string) => {
    setDropdownOpen(dropdownOpen === menu ? null : menu);
  };

  const handleLoginClick = () => {
    setLoginModalOpen(true);
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  };

  const navigateToDashboard = () => {
    if (user) {
      safeNavigate(user.role === 'teacher' ? '/teacher-dashboard' : '/parent-dashboard');
    }
  };

  return (
    <>
      <header className="header" role="banner" itemScope itemType="http://schema.org/WPHeader">
        <div className="header-container">
          {/* Logo/Brand - Fixed with proper sizing */}
          <div className="brand" itemScope itemType="http://schema.org/Organization">
            <Link
              to="/"
              className="brand-link"
              aria-label="KinderBrain Development - Home"
              itemProp="url"
            >
              <img
                src="/Logo1.png"
                alt="KinderBrain Development - Educational Games and Activities for Kids"
                className="brand-logo"
                style={{ height: '45px', width: 'auto' }}
              />
              <span className="brand-text">KinderBrain</span>
            </Link>
          </div>

          {/* Rest of navigation remains the same */}
          <nav className="desktop-nav" aria-label="Main navigation" itemScope itemType="http://schema.org/SiteNavigationElement">
            <Link
              to="/"
              className="nav-link"
              aria-current={location.pathname === '/' ? 'page' : undefined}
              itemProp="url"
            >
              <Home size={18} />
              <span itemProp="name">Home</span>
            </Link>

            {/* Features Dropdown */}
            <div className="nav-dropdown">
              <button
                className="nav-link"
                onClick={() => toggleDropdown('features')}
                aria-expanded={dropdownOpen === 'features'}
                aria-haspopup="true"
              >
                <Zap size={18} />
                <span>Features</span>
                <ChevronDown size={16} />
              </button>
              
              {dropdownOpen === 'features' && (
                <div className="dropdown-menu" role="menu">
                  <Link
                    to="/games"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                    role="menuitem"
                  >
                    <GamepadIcon size={16} />
                    <span>Educational Games</span>
                  </Link>
                  <Link
                    to="/activities"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                    role="menuitem"
                  >
                    <Star size={16} />
                    <span>Learning Activities</span>
                  </Link>
                  <Link
                    to="/curriculum"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(null)}
                    role="menuitem"
                  >
                    <Book size={16} />
                    <span>Curriculum</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className="nav-link"
              aria-current={location.pathname === '/pricing' ? 'page' : undefined}
            >
              <span>Pricing</span>
            </Link>

            <Link
              to="/blog"
              className="nav-link"
              aria-current={location.pathname === '/blog' ? 'page' : undefined}
            >
              <Book size={18} />
              <span>Blog</span>
            </Link>

            <Link
              to="/contact"
              className="nav-link"
              aria-current={location.pathname === '/contact' ? 'page' : undefined}
            >
              <Mail size={18} />
              <span>Contact</span>
            </Link>

            {/* User Account Section */}
            {user ? (
              <div className="user-menu">
                <button
                  className="user-button"
                  onClick={() => toggleDropdown('account')}
                  aria-expanded={dropdownOpen === 'account'}
                  aria-haspopup="true"
                >
                  <User size={20} />
                  <span>Account</span>
                  <ChevronDown size={16} />
                </button>
                
                {dropdownOpen === 'account' && (
                  <div className="dropdown-menu" role="menu">
                    <button
                      onClick={navigateToDashboard}
                      className="dropdown-item"
                      role="menuitem"
                    >
                      <User size={16} />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item"
                      role="menuitem"
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <button
                  onClick={handleLoginClick}
                  className="auth-button login-button"
                  aria-label="Sign in to your account"
                >
                  <LogIn size={16} />
                  <span>Sign In</span>
                </button>
                <Link
                  to="/pricing"
                  className="auth-button signup-button"
                  aria-label="Get started with KinderBrain"
                >
                  <UserPlus size={16} />
                  <span>Get Started</span>
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            itemScope
            itemType="http://schema.org/SiteNavigationElement"
          >
            <Link
              to="/"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
              itemProp="url"
            >
              <Home size={18} />
              <span itemProp="name">Home</span>
            </Link>

            <div className="mobile-nav-section">
              <span className="mobile-nav-label">Features</span>
              <Link
                to="/games"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <GamepadIcon size={16} />
                <span>Educational Games</span>
              </Link>
              <Link
                to="/activities"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Star size={16} />
                <span>Learning Activities</span>
              </Link>
              <Link
                to="/curriculum"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Book size={16} />
                <span>Curriculum</span>
              </Link>
            </div>

            <Link
              to="/pricing"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Pricing</span>
            </Link>

            <Link
              to="/blog"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Book size={18} />
              <span>Blog</span>
            </Link>

            <Link
              to="/contact"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Mail size={18} />
              <span>Contact</span>
            </Link>

            {user ? (
              <div className="mobile-nav-section">
                <span className="mobile-nav-label">Account</span>
                <button
                  onClick={() => { navigateToDashboard(); setMobileMenuOpen(false); }}
                  className="mobile-nav-link"
                >
                  <User size={16} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="mobile-nav-link"
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="mobile-nav-section">
                <span className="mobile-nav-label">Account</span>
                <button
                  onClick={() => { handleLoginClick(); setMobileMenuOpen(false); }}
                  className="mobile-nav-link"
                >
                  <LogIn size={16} />
                  <span>Sign In</span>
                </button>
                <Link
                  to="/pricing"
                  className="mobile-nav-link signup-mobile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserPlus size={16} />
                  <span>Get Started</span>
                </Link>
              </div>
            )}
          </nav>
        )}
      </header>

      <AuthModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  );
};

export default Header;

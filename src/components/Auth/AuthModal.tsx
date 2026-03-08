import React from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  if (!isOpen) return null;

  const handleSignup = () => {
    // Redirect to signup or handle authentication
    onAuthSuccess();
  };

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Join Kinder Brain Development</h2>
        <p>Start your free trial to access all cognitive games</p>
        <button onClick={handleSignup} className="signup-button">
          Sign Up Free
        </button>
        <p className="login-prompt">
          Already have an account? <a href="/login">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;

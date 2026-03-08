import React from 'react';
import { getString } from '../../utils/language';
import './Celebration.css';

interface CelebrationProps {
  language: 'en' | 'es';
}

const Celebration: React.FC<CelebrationProps> = ({ language }) => {
  return (
    <div className="celebration-overlay">
      <div className="celebration-content">
        <div className="confetti">🎉</div>
        <div className="celebration-message">
          {getString('correct', language)}
        </div>
        <div className="celebration-subtitle">
          +20 points! ✨
        </div>
        <div className="sparkles">
          <div className="sparkle">✨</div>
          <div className="sparkle">🌟</div>
          <div className="sparkle">⭐</div>
        </div>
      </div>
    </div>
  );
};

export default Celebration;
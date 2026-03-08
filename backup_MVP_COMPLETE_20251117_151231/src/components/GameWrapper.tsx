import React, { useState } from 'react';
import { X, Smartphone, Wifi, WifiOff } from 'lucide-react';
import MemoryMatch from './MemoryMatch';
import PatternPuzzles from './PatternPuzzles';
import CountingFun from './CountingFun';
import ShapeSorting from './ShapeSorting';
import FocusBuilder from './FocusBuilder';
import VocabularyMatch from './VocabularyMatch';
import MathChallenges from './MathChallenges';
import './GameWrapper.css';

interface GameWrapperProps {
  gameName: string;
  isOpen: boolean;
  onClose: () => void;
}

const GameWrapper: React.FC<GameWrapperProps> = ({ gameName, isOpen, onClose }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Listen for online/offline status
  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const renderGame = () => {
    switch (gameName) {
      case 'Memory Match':
        return <MemoryMatch />;
      case 'Pattern Puzzles':
        return <PatternPuzzles />;
      case 'Counting Fun':
        return <CountingFun />;
      case 'Shape Sorting':
        return <ShapeSorting />;
      case 'Focus Builder':
        return <FocusBuilder />;
      case 'Vocabulary Match':
        return <VocabularyMatch />;
      case 'Math Challenges':
        return <MathChallenges />;
      default:
        return <div>Game coming soon!</div>;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="game-wrapper-overlay">
      <div className="game-wrapper">
        <div className="game-header">
          <div className="game-title">
            <h2>{gameName}</h2>
            <div className="game-status">
              {isOnline ? (
                <Wifi size={16} className="online" title="Online" />
              ) : (
                <WifiOff size={16} className="offline" title="Offline" />
              )}
              <Smartphone size={16} className="mobile-friendly" title="Mobile Friendly" />
            </div>
          </div>
          <button className="close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="game-content">
          {renderGame()}
        </div>

        <div className="game-footer">
          <p>🎮 This game works offline and on mobile devices!</p>
        </div>
      </div>
    </div>
  );
};

export default GameWrapper;




import React, { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';
import './PatternPuzzles.css';

const PatternPuzzles: React.FC = () => {
  const [currentPattern, setCurrentPattern] = useState<number[]>([]);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [isShowingPattern, setIsShowingPattern] = useState(true);

  const shapes = ['🔴', '🔵', '🟢', '🟡', '🟣'];
  
  const startNewGame = () => {
    const newPattern = Array.from({ length: level + 2 }, () => 
      Math.floor(Math.random() * shapes.length)
    );
    setCurrentPattern(newPattern);
    setUserPattern([]);
    setIsShowingPattern(true);
    
    // Auto-hide pattern after showing it
    setTimeout(() => {
      setIsShowingPattern(false);
    }, 2000 + (level * 500)); // Longer display for higher levels
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleShapeClick = (index: number) => {
    if (isShowingPattern) return;
    
    const newUserPattern = [...userPattern, index];
    setUserPattern(newUserPattern);
    
    // Check if pattern matches
    if (newUserPattern[newUserPattern.length - 1] === currentPattern[newUserPattern.length - 1]) {
      if (newUserPattern.length === currentPattern.length) {
        // Pattern complete
        setScore(score + level * 10);
        setLevel(level + 1);
        setTimeout(startNewGame, 1000);
      }
    } else {
      // Pattern wrong
      setUserPattern([]);
      setTimeout(() => {
        setUserPattern([]);
        setIsShowingPattern(true);
        setTimeout(() => setIsShowingPattern(false), 1500);
      }, 500);
    }
  };

  return (
    <div className="pattern-puzzles-game">
      <div className="game-header">
        <h3>Pattern Puzzles 🔍</h3>
        <div className="game-stats">
          <div className="stat">
            <span>Level: {level}</span>
            <span>Score: {score}</span>
          </div>
          <div className="mobile-indicator">
            <Smartphone size={14} />
            Touch Friendly
          </div>
        </div>
      </div>
      
      <div className="pattern-display">
        <p>{isShowingPattern ? 'Watch the pattern...' : 'Now repeat the pattern!'}</p>
        <div className="pattern-sequence">
          {currentPattern.map((shapeIndex, index) => (
            <span 
              key={index} 
              className={`pattern-shape ${isShowingPattern ? 'showing' : 'hidden'}`}
            >
              {shapes[shapeIndex]}
            </span>
          ))}
        </div>
      </div>

      <div className="shape-grid">
        {shapes.map((shape, index) => (
          <button
            key={index}
            className="shape-button"
            onClick={() => handleShapeClick(index)}
            disabled={isShowingPattern || userPattern.length >= currentPattern.length}
          >
            {shape}
          </button>
        ))}
      </div>

      <div className="user-pattern">
        <p>Your pattern:</p>
        <div className="user-sequence">
          {userPattern.map((shapeIndex, index) => (
            <span key={index} className="user-shape">
              {shapes[shapeIndex]}
            </span>
          ))}
        </div>
      </div>

      <button className="new-game-button" onClick={startNewGame}>
        {currentPattern.length === 0 ? 'Start Game' : 'Restart Pattern'}
      </button>

      <div className="game-tips">
        <p>💡 <strong>Offline Game:</strong> No internet needed! Perfect for car rides and travel.</p>
      </div>
    </div>
  );
};

export default PatternPuzzles;

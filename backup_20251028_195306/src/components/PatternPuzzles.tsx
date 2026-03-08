import React, { useState } from 'react';

interface PatternPuzzlesProps {
  onSuccess: () => void;
}

const PatternPuzzles: React.FC<PatternPuzzlesProps> = ({ onSuccess }) => {
  const patterns = [
    { sequence: ['🔴', '🔵', '🔴', '🔵', '?'], answer: '🔴' },
    { sequence: ['⭐', '🌟', '⭐', '🌟', '?'], answer: '⭐' },
    { sequence: ['🐶', '🐱', '🐶', '🐱', '?'], answer: '🐶' },
    { sequence: ['🔺', '🔷', '🔺', '🔷', '?'], answer: '🔺' }
  ];

  const [currentPattern, setCurrentPattern] = useState(0);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAnswer = (answer: string) => {
    if (answer === patterns[currentPattern].answer) {
      setScore(score + 1);
      setShowConfetti(true);
      onSuccess();
      
      setTimeout(() => {
        setShowConfetti(false);
        setCurrentPattern((currentPattern + 1) % patterns.length);
      }, 1500);
    }
  };

  return (
    <div className="pattern-game">
      <div className="game-stats">
        <span>Score: {score} 🏆</span>
        <span>Pattern: {currentPattern + 1}/{patterns.length}</span>
      </div>

      <div className="pattern-display">
        <h4>Complete the Pattern:</h4>
        <div className="pattern-sequence">
          {patterns[currentPattern].sequence.map((item, index) => (
            <span key={index} className="pattern-item">
              {item === '?' ? (
                <span className="pattern-question">?</span>
              ) : (
                item
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="pattern-options">
        {['🔴', '🔵', '⭐', '🌟', '🐶', '🐱', '🔺', '🔷']
          .filter(emoji => emoji !== patterns[currentPattern].sequence[3])
          .map(emoji => (
            <button
              key={emoji}
              className="pattern-option"
              onClick={() => handleAnswer(emoji)}
            >
              {emoji}
            </button>
          ))
        }
      </div>

      {showConfetti && (
        <div className="confetti">
          {['🎉', '⭐', '✨', '🎊', '👍'].map((emoji, index) => (
            <span key={index} className="confetti-emoji" style={{
              animationDelay: `${index * 0.2}s`
            }}>
              {emoji}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatternPuzzles;
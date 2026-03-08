import React, { useState, useEffect } from 'react';
import { Smartphone, Target } from 'lucide-react';
import './FocusBuilder.css';

const FocusBuilder: React.FC = () => {
  const [targets, setTargets] = useState<Array<{id: number; x: number; y: number; clicked: boolean}>>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const generateTargets = () => {
    const newTargets = [];
    for (let i = 0; i < 5; i++) {
      newTargets.push({
        id: i,
        x: Math.random() * 80 + 10, // 10-90%
        y: Math.random() * 70 + 15, // 15-85%
        clicked: false
      });
    }
    setTargets(newTargets);
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
    setGameOver(false);
    generateTargets();
  };

  const handleTargetClick = (id: number) => {
    if (!gameActive || gameOver) return;

    setTargets(prev => prev.map(target => 
      target.id === id ? {...target, clicked: true} : target
    ));
    
    setScore(prev => prev + 10);
    setTimeout(() => generateTargets(), 300);
  };

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameActive(false);
      setGameOver(true);
    }
  }, [gameActive, timeLeft]);

  return (
    <div className="focus-builder-game">
      <div className="game-header">
        <h3>Focus Builder 🎯</h3>
        <div className="game-stats">
          <div className="stat">
            <span>Time: {timeLeft}s</span>
            <span>Score: {score}</span>
          </div>
          <div className="mobile-indicator">
            <Smartphone size={14} />
            Touch Friendly
          </div>
        </div>
      </div>

      <div className="game-instructions">
        <p>Click the targets as quickly as possible to build focus and attention!</p>
      </div>

      <div className="game-area">
        {!gameActive && !gameOver && (
          <div className="start-screen">
            <Target size={48} />
            <h4>Ready to Build Focus?</h4>
            <p>Click targets quickly to score points!</p>
            <button className="start-button" onClick={startGame}>
              Start Game
            </button>
          </div>
        )}

        {gameActive && (
          <div className="targets-container">
            {targets.map(target => (
              <button
                key={target.id}
                className={`target ${target.clicked ? 'clicked' : ''}`}
                style={{
                  left: `${target.x}%`,
                  top: `${target.y}%`
                }}
                onClick={() => handleTargetClick(target.id)}
                disabled={target.clicked}
              >
                🎯
              </button>
            ))}
          </div>
        )}

        {gameOver && (
          <div className="game-over">
            <h4>Game Over! 🎉</h4>
            <p>Final Score: {score}</p>
            <p>Focus Level: {score >= 200 ? 'Expert' : score >= 100 ? 'Advanced' : 'Beginner'}</p>
            <button className="play-again-button" onClick={startGame}>
              Play Again
            </button>
          </div>
        )}
      </div>

      <div className="game-tips">
        <p>💡 <strong>Attention Training:</strong> This game helps improve focus and reaction time!</p>
      </div>
    </div>
  );
};

export default FocusBuilder;

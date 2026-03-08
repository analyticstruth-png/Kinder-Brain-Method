// File: src/components/FocusBuilder.tsx
import React, { useState, useEffect, useCallback } from 'react';

interface FocusBuilderProps {
  onComplete: () => void;
}

const FocusBuilder: React.FC<FocusBuilderProps> = ({ onComplete }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShowing, setIsShowing] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2'];

  const generateSequence = useCallback(() => {
    const newSequence = [];
    const sequenceLength = level + 1;
    
    for (let i = 0; i < sequenceLength; i++) {
      newSequence.push(Math.floor(Math.random() * 5));
    }
    
    setSequence(newSequence);
    setUserSequence([]);
    playSequence(newSequence);
  }, [level]);

  const playSequence = useCallback((seq: number[]) => {
    setIsPlaying(true);
    setIsShowing(true);
    
    seq.forEach((num, index) => {
      setTimeout(() => {
        const tile = document.querySelector(`.tile-${num}`) as HTMLElement;
        if (tile) {
          tile.style.transform = 'scale(1.2)';
          tile.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.8)';
          
          setTimeout(() => {
            tile.style.transform = 'scale(1)';
            tile.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
          }, 500);
        }
        
        if (index === seq.length - 1) {
          setTimeout(() => {
            setIsShowing(false);
            setIsPlaying(false);
          }, 600);
        }
      }, (index + 1) * 1000);
    });
  }, []);

  useEffect(() => {
    if (level === 1) {
      generateSequence();
    }
  }, [level, generateSequence]);

  const handleTileClick = (index: number) => {
    if (isPlaying || isShowing) return;
    
    // Highlight the tile temporarily
    const tile = document.querySelector(`.tile-${index}`) as HTMLElement;
    if (tile) {
      tile.style.transform = 'scale(1.1)';
      setTimeout(() => {
        tile.style.transform = 'scale(1)';
      }, 300);
    }
    
    // Add to user sequence
    const newUserSequence = [...userSequence, index];
    setUserSequence(newUserSequence);
    
    // Check if correct
    if (sequence[newUserSequence.length - 1] !== index) {
      setGameOver(true);
      return;
    }
    
    // Check if sequence complete
    if (newUserSequence.length === sequence.length) {
      // Level complete!
      onComplete();
      setTimeout(() => {
        setLevel(prev => prev + 1);
        generateSequence();
      }, 1000);
    }
  };

  const startGame = () => {
    setLevel(1);
    setGameOver(false);
    generateSequence();
  };

  return (
    <div className="focus-builder-game">
      <div className="game-info">
        <h3>Level: {level}</h3>
        <p>Watch the sequence and repeat it!</p>
      </div>
      
      {gameOver ? (
        <div className="game-over">
          <h3>Game Over! 🎯</h3>
          <p>You reached level {level}</p>
          <button onClick={startGame} className="reset-button">
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="tiles-container">
            {colors.map((color, index) => (
              <div
                key={index}
                className={`tile tile-${index}`}
                style={{ backgroundColor: color }}
                onClick={() => handleTileClick(index)}
              ></div>
            ))}
          </div>
          
          <div className="instructions">
            {isShowing ? (
              <p>Watch carefully...</p>
            ) : isPlaying ? (
              <p>Wait for the sequence to finish...</p>
            ) : userSequence.length === 0 ? (
              <p>Your turn! Repeat the sequence.</p>
            ) : (
              <p>Good! Keep going...</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default FocusBuilder;
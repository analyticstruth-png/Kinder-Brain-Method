import React, { useState, useEffect } from 'react';
import { RefreshCw, Smartphone } from 'lucide-react';
import './MemoryMatch.css';

const MemoryMatch: React.FC = () => {
  const [cards, setCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

  const initializeGame = () => {
    const gameCards = [...emojis, ...emojis]
      .map((emoji, index) => ({
        id: index,
        emoji,
        flipped: false,
        matched: false
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(gameCards);
    setFlippedCards([]);
    setMoves(0);
    setGameCompleted(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedCards.length === 2 || cards[index].flipped || cards[index].matched) {
      return;
    }

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, index];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstIndex, secondIndex] = newFlippedCards;
      
      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        // Match found
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[firstIndex].matched = true;
          updatedCards[secondIndex].matched = true;
          setCards(updatedCards);
          setFlippedCards([]);

          // Check if game is completed
          if (updatedCards.every(card => card.matched)) {
            setGameCompleted(true);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[firstIndex].flipped = false;
          updatedCards[secondIndex].flipped = false;
          setCards(updatedCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="memory-match-game">
      <div className="game-controls">
        <div className="game-stats">
          <span>Moves: {moves}</span>
          <span className="mobile-indicator">
            <Smartphone size={14} />
            Mobile Friendly
          </span>
        </div>
        <button onClick={initializeGame} className="reset-button">
          <RefreshCw size={16} />
          New Game
        </button>
      </div>

      <div className="memory-grid">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`memory-card ${
              card.flipped || card.matched ? 'flipped' : ''
            } ${card.matched ? 'matched' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            <div className="card-inner">
              <div className="card-front">?</div>
              <div className="card-back">{card.emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {gameCompleted && (
        <div className="game-completed">
          <h3>🎉 Congratulations! 🎉</h3>
          <p>You completed the game in {moves} moves!</p>
          <button onClick={initializeGame} className="play-again-button">
            Play Again
          </button>
        </div>
      )}

      <div className="game-tips">
        <p>💡 <strong>Tip:</strong> This game works completely offline and is optimized for touch screens!</p>
      </div>
    </div>
  );
};

export default MemoryMatch;

import React, { useState, useEffect } from 'react';

interface MemoryMatchProps {
  difficulty?: string;
  demoMode?: boolean;
  cardCount?: number;
  onComplete?: (score: number, timeSpent: number) => void;
}

const MemoryMatch: React.FC<MemoryMatchProps> = ({ 
  difficulty = 'easy', 
  demoMode = true,
  cardCount = 16, // Increased from 8 to 16 for more challenge
  onComplete 
}) => {
  const [cards, setCards] = useState<Array<{ id: number; symbol: string; flipped: boolean; matched: boolean }>>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Available symbols - more variety for 16 cards
  const allSymbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🦄', '🐝', '🐢', '🐬', '🦉', '🦋', '🐙', '🦀', '🐳'];

  // Initialize game
  useEffect(() => {
    resetGame();
  }, [cardCount]);

  const resetGame = () => {
    const gameSymbols = allSymbols.slice(0, cardCount / 2);
    const gameCards = [...gameSymbols, ...gameSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({ 
        id: index, 
        symbol, 
        flipped: false, 
        matched: false 
      }));
    
    setCards(gameCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setMatches(0);
    setGameComplete(false);
    setGameStarted(false);
  };

  const startGame = () => {
    setGameStarted(true);
    // Show all cards briefly at start
    const allCardIds = cards.map(card => card.id);
    setFlipped(allCardIds);
    
    setTimeout(() => {
      setFlipped([]);
      setCards(prevCards => 
        prevCards.map(card => ({ ...card, flipped: false }))
      );
    }, 2000); // Show all cards for 2 seconds
  };

  const handleCardClick = (id: number) => {
    if (gameComplete) return;
    
    if (!gameStarted) {
      startGame();
      return;
    }
    
    // Don't allow flipping if already flipped, matched, or two cards are already flipped
    if (flipped.length === 2 || solved.includes(id) || flipped.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    setMoves(moves + 1);

    // Update card flipped state
    setCards(prevCards => 
      prevCards.map(card => 
        card.id === id ? { ...card, flipped: true } : card
      )
    );

    // Check for match when two cards are flipped
    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // Match found
        const newSolved = [...solved, firstId, secondId];
        setSolved(newSolved);
        setMatches(matches + 1);
        
        // Update card matched state
        setCards(prevCards => 
          prevCards.map(card => 
            newSolved.includes(card.id) ? { ...card, matched: true } : card
          )
        );

        setTimeout(() => {
          setFlipped([]);
          
          // Check if game is complete
          if (newSolved.length === cards.length) {
            setGameComplete(true);
            onComplete?.(matches + 1, moves);
          }
        }, 500);
      } else {
        // No match - flip back after delay
        setTimeout(() => {
          setFlipped([]);
          setCards(prevCards => 
            prevCards.map(card => 
              card.id === firstId || card.id === secondId ? { ...card, flipped: false } : card
            )
          );
        }, 1000);
      }
    }
  };

  const getGridColumns = () => {
    if (cardCount <= 12) return 'repeat(4, 1fr)';
    if (cardCount <= 16) return 'repeat(4, 1fr)';
    return 'repeat(6, 1fr)';
  };

  const getCardSize = () => {
    if (cardCount <= 12) return '70px';
    if (cardCount <= 16) return '60px';
    return '50px';
  };

  return (
    <div style={{ textAlign: 'center', padding: '10px' }}>
      {/* Game Header */}
      <div style={{ marginBottom: '15px' }}>
        <h4 style={{ margin: '0 0 5px 0', color: '#4a7a2d' }}>Memory Match Challenge</h4>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#4a7a2d',
          background: '#f0f8f0',
          padding: '8px',
          borderRadius: '8px'
        }}>
          <div>Moves: {moves}</div>
          <div>Matches: {matches}/{cardCount/2}</div>
          <div>Pairs: {cardCount/2}</div>
        </div>
      </div>

      {/* Game Board */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: getGridColumns(),
        gap: '8px',
        maxWidth: cardCount <= 16 ? '320px' : '400px',
        margin: '0 auto',
        padding: '10px',
        background: '#f8f8f8',
        borderRadius: '12px',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
      }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            style={{
              width: getCardSize(),
              height: getCardSize(),
              backgroundColor: card.matched ? '#4CAF50' : (card.flipped ? '#ffd700' : '#4a7a2d'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              cursor: card.matched ? 'default' : 'pointer',
              fontSize: cardCount <= 16 ? '20px' : '16px',
              color: 'white',
              transition: 'all 0.3s ease',
              transform: card.flipped || card.matched ? 'rotateY(0deg)' : 'rotateY(180deg)',
              boxShadow: '0 3px 6px rgba(0,0,0,0.2)',
              border: card.matched ? '2px solid #2E7D32' : '2px solid transparent'
            }}
          >
            {card.flipped || card.matched ? card.symbol : '?'}
          </div>
        ))}
      </div>

      {/* Game Controls */}
      <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button
          onClick={resetGame}
          style={{
            backgroundColor: '#ff6b6b',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          🔄 New Game
        </button>
        
        {!gameStarted && !gameComplete && (
          <button
            onClick={startGame}
            style={{
              backgroundColor: '#4a7a2d',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            🎮 Start Game
          </button>
        )}
      </div>

      {/* Game Instructions */}
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        {!gameStarted && !gameComplete && (
          <p>Click "Start Game" to begin! You'll see all cards briefly first. 🎯</p>
        )}
        {gameStarted && !gameComplete && (
          <p>Find all {cardCount/2} matching pairs! Current matches: {matches} 🧠</p>
        )}
      </div>

      {/* Game Complete Message */}
      {gameComplete && (
        <div style={{ 
          marginTop: '15px', 
          padding: '15px',
          backgroundColor: '#4CAF50',
          color: 'white',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          🎉 Congratulations! You found all {matches} pairs in {moves} moves!
        </div>
      )}

      {/* Difficulty Indicator */}
      <div style={{ marginTop: '10px', fontSize: '11px', color: '#888' }}>
        {cardCount === 8 && 'Easy: 4 pairs'}
        {cardCount === 12 && 'Medium: 6 pairs'}
        {cardCount === 16 && 'Challenge: 8 pairs'}
        {cardCount === 20 && 'Expert: 10 pairs'}
        {cardCount === 24 && 'Master: 12 pairs'}
      </div>
    </div>
  );
};

export default MemoryMatch;

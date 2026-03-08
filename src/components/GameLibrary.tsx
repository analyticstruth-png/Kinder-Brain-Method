import React from 'react';
import { GamepadIcon, Star } from 'lucide-react';
import './GameLibrary.css';

interface GameLibraryProps {
  onPlayGame?: (gameName: string) => void;
}

const GameLibrary: React.FC<GameLibraryProps> = ({ onPlayGame }) => {
  const games = [
    { 
      id: 1, 
      name: 'Memory Match', 
      description: 'Improve memory and concentration with card matching',
      difficulty: 'Easy',
      unlocked: true,
      premium: false,
      category: 'cognitive'
    },
    { 
      id: 2, 
      name: 'Pattern Puzzles', 
      description: 'Develop pattern recognition and sequencing skills',
      difficulty: 'Medium', 
      unlocked: true,
      premium: false,
      category: 'cognitive'
    },
    { 
      id: 3, 
      name: 'Counting Fun', 
      description: 'Build math and counting skills with interactive games',
      difficulty: 'Easy',
      unlocked: true,
      premium: false,
      category: 'math'
    },
    { 
      id: 4, 
      name: 'Shape Sorting', 
      description: 'Learn shapes, colors, and categorization',
      difficulty: 'Easy',
      unlocked: true,
      premium: false,
      category: 'cognitive'
    },
    { 
      id: 5, 
      name: 'Vocabulary Match', 
      description: 'Build language and word recognition skills',
      difficulty: 'Medium',
      unlocked: true,
      premium: true,
      category: 'language'
    },
    { 
      id: 6, 
      name: 'Logic Puzzles', 
      description: 'Enhance critical thinking and problem-solving',
      difficulty: 'Hard',
      unlocked: true,
      premium: true,
      category: 'cognitive'
    },
    { 
      id: 7, 
      name: 'Focus Builder', 
      description: 'Train attention and concentration skills',
      difficulty: 'Medium',
      unlocked: true,
      premium: true,
      category: 'cognitive'
    },
    { 
      id: 8, 
      name: 'Math Challenges', 
      description: 'Advanced math problem solving and reasoning',
      difficulty: 'Hard',
      unlocked: true,
      premium: true,
      category: 'math'
    }
  ];

  const handlePlayGame = (gameName: string) => {
    if (onPlayGame) {
      onPlayGame(gameName);
    }
  };

  return (
    <div className="game-library">
      <div className="section-header">
        <h2><GamepadIcon size={20} /> Cognitive Games Library</h2>
        <span className="game-count">{games.length} games available</span>
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <div key={game.id} className={`game-card ${game.premium ? 'premium' : ''}`}>
            <div className="game-header">
              <h4>{game.name}</h4>
              {game.premium && <Star size={16} className="premium-badge" />}
            </div>
            <p className="game-description">{game.description}</p>
            <div className="game-meta">
              <div className="game-tags">
                <span className="difficulty">{game.difficulty}</span>
                <span className="category">{game.category}</span>
              </div>
              <button 
                className="play-button"
                onClick={() => handlePlayGame(game.name)}
              >
                Play Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="library-footer">
        <p>🎮 All games work offline and are optimized for mobile devices!</p>
      </div>
    </div>
  );
};

export default GameLibrary;

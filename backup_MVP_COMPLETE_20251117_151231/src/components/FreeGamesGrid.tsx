import React from 'react';
import { GamepadIcon, Star, Lock } from 'lucide-react';
import './FreeGamesGrid.css';

const FreeGamesGrid: React.FC = () => {
  const freeGames = [
    {
      id: 1,
      name: 'Memory Match',
      description: 'Train your memory with matching cards',
      icon: '🧠',
      difficulty: 'Easy',
      unlocked: true,
      premium: false
    },
    {
      id: 2,
      name: 'Pattern Puzzles',
      description: 'Recognize and complete patterns',
      icon: '🔍',
      difficulty: 'Medium',
      unlocked: true,
      premium: false
    },
    {
      id: 3,
      name: 'Counting Fun',
      description: 'Learn numbers and counting',
      icon: '🔢',
      difficulty: 'Easy',
      unlocked: true,
      premium: false
    },
    {
      id: 4,
      name: 'Shape Sorting',
      description: 'Sort shapes by color and type',
      icon: '🔺',
      difficulty: 'Easy',
      unlocked: true,
      premium: false
    },
    {
      id: 5,
      name: 'Vocabulary Match',
      description: 'Build language skills',
      icon: '📚',
      difficulty: 'Medium',
      unlocked: false,
      premium: true
    },
    {
      id: 6,
      name: 'Logic Puzzles',
      description: 'Develop critical thinking',
      icon: '🎯',
      difficulty: 'Hard',
      unlocked: false,
      premium: true
    }
  ];

  return (
    <div className="free-games-grid">
      <div className="section-header">
        <h2><GamepadIcon size={20} /> Available Games</h2>
        <span className="games-count">{freeGames.filter(g => g.unlocked).length} free games</span>
      </div>

      <div className="games-grid">
        {freeGames.map((game) => (
          <div key={game.id} className={`game-card ${game.unlocked ? 'unlocked' : 'locked'} ${game.premium ? 'premium' : ''}`}>
            <div className="game-icon">{game.icon}</div>
            
            <div className="game-info">
              <div className="game-header">
                <h4>{game.name}</h4>
                {game.premium && <Star size={14} className="premium-badge" />}
              </div>
              
              <p className="game-description">{game.description}</p>
              
              <div className="game-meta">
                <span className="difficulty">{game.difficulty}</span>
                <span className="status">
                  {game.unlocked ? (
                    <span className="available">Available</span>
                  ) : (
                    <div className="locked-status">
                      <Lock size={12} />
                      <span>Premium</span>
                    </div>
                  )}
                </span>
              </div>
            </div>

            {!game.unlocked && (
              <div className="upgrade-overlay">
                <p>Upgrade to Family Plan to unlock!</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="upgrade-cta">
        <div className="cta-content">
          <h3>Want more games?</h3>
          <p>Upgrade to Family Plan and get access to all 8+ premium games!</p>
          <button className="upgrade-button">
            Upgrade Now - $7.99/month
          </button>
        </div>
      </div>
    </div>
  );
};

export default FreeGamesGrid;

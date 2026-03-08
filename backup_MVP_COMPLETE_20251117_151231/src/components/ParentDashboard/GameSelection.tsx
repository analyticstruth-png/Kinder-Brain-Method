import React, { useState } from 'react';
import { HonorRollers, MazeMindQuest } from '../Games';
import type { Subscription } from '../../types/parentTypes';

interface Game {
  id: string;
  name: string;
  description: string;
  icon: string;
  ageRange: string;
  skills: string[];
  isPremium: boolean;
}

interface GamesSectionProps {
  games: Game[];
  subscription: Subscription | null;
}

const GamesSection: React.FC<GamesSectionProps> = ({ games, subscription }) => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [selectedChild, setSelectedChild] = useState<string>('1'); // Default to first child

  const mockChildren = [
    { id: '1', name: 'Emma', age: 5 },
    { id: '2', name: 'Liam', age: 3 }
  ];

  const handleGameComplete = (score: number, money: number) => {
    console.log(`Game completed! Score: ${score}, Money: $${money}`);
    // Here you would save to your backend
    alert(`Great job! ${mockChildren.find(c => c.id === selectedChild)?.name} earned ${score} points and $${money}!`);
  };

  const renderGame = () => {
    if (!selectedGame) return null;

    const commonProps = {
      academicLevel: 'K' as const,
      onHomeClick: () => setSelectedGame(null),
      onGameComplete: handleGameComplete
    };

    switch (selectedGame) {
      case 'honor-rollers':
        return <HonorRollers {...commonProps} />;
      case 'maze-mind-quest':
        return <MazeMindQuest {...commonProps} />;
      default:
        return null;
    }
  };

  // If a game is selected, show the game player
  if (selectedGame) {
    return (
      <div className="game-player-container">
        <div className="game-header bg-white p-4 rounded-lg shadow-sm mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setSelectedGame(null)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                ← Back to Games
              </button>
              <div className="child-selector">
                <label className="text-sm text-gray-600 mr-2">Playing as:</label>
                <select 
                  value={selectedChild}
                  onChange={(e) => setSelectedChild(e.target.value)}
                  className="border rounded px-2 py-1 text-sm"
                >
                  {mockChildren.map(child => (
                    <option key={child.id} value={child.id}>
                      {child.name} ({child.age} years)
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Parent Plan Game
            </div>
          </div>
        </div>
        {renderGame()}
      </div>
    );
  }

  // Show games selection grid
  return (
    <div className="games-section">
      <div className="section-header mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Learning Games</h2>
        <p className="text-gray-600 text-lg">
          Interactive educational games designed to develop cognitive skills through play
        </p>
      </div>

      <div className="games-grid grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map(game => (
          <div key={game.id} className="game-card bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="game-header flex items-start justify-between mb-4">
              <div className="game-icon text-4xl mb-2">{game.icon}</div>
              {game.isPremium && (
                <span className="premium-badge bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  PREMIUM
                </span>
              )}
            </div>
            
            <h3 className="game-title text-xl font-bold text-gray-900 mb-2">
              {game.name}
            </h3>
            
            <p className="game-description text-gray-600 mb-4">
              {game.description}
            </p>
            
            <div className="game-meta mb-4">
              <div className="age-range text-sm text-gray-500 mb-2">
                <strong>Age:</strong> {game.ageRange} years
              </div>
              <div className="skills">
                <strong className="text-sm text-gray-500">Skills:</strong>
                <div className="skill-tags flex flex-wrap gap-1 mt-1">
                  {game.skills.map(skill => (
                    <span key={skill} className="skill-tag bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedGame(game.id)}
              className="play-btn w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>🎮 Play Now</span>
            </button>
          </div>
        ))}
      </div>

      {/* Educational Benefits Section */}
      <div className="benefits-section mt-12 bg-blue-50 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Why Educational Games?
        </h3>
        <div className="benefits-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="benefit text-center">
            <div className="benefit-icon text-3xl mb-3">🧠</div>
            <h4 className="font-semibold text-gray-900 mb-2">Cognitive Development</h4>
            <p className="text-gray-600 text-sm">
              Enhance memory, problem-solving, and critical thinking skills through engaging gameplay
            </p>
          </div>
          <div className="benefit text-center">
            <div className="benefit-icon text-3xl mb-3">💡</div>
            <h4 className="font-semibold text-gray-900 mb-2">Learning Reinforcement</h4>
            <p className="text-gray-600 text-sm">
              Practice academic concepts in a fun, interactive environment that encourages repetition
            </p>
          </div>
          <div className="benefit text-center">
            <div className="benefit-icon text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
            <p className="text-gray-600 text-sm">
              Monitor your child's development with detailed analytics and progress reports
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamesSection;
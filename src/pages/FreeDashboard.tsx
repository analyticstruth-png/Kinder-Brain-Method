import React from 'react';
import { Brain, GamepadIcon, Trophy, Users } from 'lucide-react';
import MemoryMatch from '../components/MemoryMatch';
import PatternPuzzles from '../components/PatternPuzzles';
import CountingFun from '../components/CountingFun';
import ShapeSorting from '../components/ShapeSorting';
import FreeGamesGrid from '../components/FreeGamesGrid';
import LearningProgress from '../components/LearningProgress';
import './FreeDashboard.css';

const FreeDashboard: React.FC = () => {
  return (
    <div className="free-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome to Your Learning Journey! 🎉</h1>
          <p>Explore free cognitive games designed for young minds</p>
        </div>
        
        <div className="upgrade-cta">
          <div className="cta-content">
            <Users size={24} />
            <div>
              <h3>Unlock Full Access!</h3>
              <p>Get 8+ premium games, progress tracking, and family accounts</p>
            </div>
          </div>
          <button className="upgrade-button">
            Upgrade to Family Plan - $7.99/month
          </button>
        </div>
      </div>

      {/* Learning Progress Overview */}
      <LearningProgress />

      {/* Free Games Grid */}
      <FreeGamesGrid />

      {/* Individual Game Sections */}
      <section className="game-section">
        <h2><GamepadIcon size={24} /> Memory Match Game</h2>
        <MemoryMatch />
      </section>

      <section className="game-section">
        <h2><Brain size={24} /> Pattern Puzzles</h2>
        <PatternPuzzles />
      </section>

      <section className="game-section">
        <h2>🔢 Counting Fun</h2>
        <CountingFun />
      </section>

      <section className="game-section">
        <h2>🔺 Shape Sorting</h2>
        <ShapeSorting />
      </section>

      <div className="dashboard-footer">
        <div className="free-limits">
          <h3>Free Plan Includes:</h3>
          <ul>
            <li>✅ 4 Cognitive Games</li>
            <li>✅ Basic Memory Training</li>
            <li>✅ Pattern Recognition</li>
            <li>✅ Printable Worksheets</li>
            <li>✅ Community Access</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FreeDashboard;

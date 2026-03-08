import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Trophy, Clock, User, Gamepad, Download, Star, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import MemoryMatch from '../components/MemoryMatch';
import PatternPuzzles from '../components/PatternPuzzles';
import ShapeSorting from '../components/ShapeSorting';
import CountingFun from '../components/CountingFun';
import FocusBuilder from '../components/FocusBuilder';
import './FreeDashboard.css';

interface GameStats {
  gamesPlayed: number;
  totalTime: number;
  achievements: number;
}

const FreeDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'games' | 'progress' | 'resources'>('games');
  const [stats, setStats] = useState<GameStats>({
    gamesPlayed: 0,
    totalTime: 0,
    achievements: 0
  });

  const freeGames = [
    {
      id: 1,
      name: 'Memory Match',
      description: 'Boost working memory and attention skills',
      icon: Brain,
      component: <MemoryMatch onGameComplete={(timeSpent) => handleGameComplete(1, timeSpent)} />
    },
    {
      id: 2,
      name: 'Pattern Puzzles',
      description: 'Develop visual-spatial reasoning and pattern recognition',
      icon: Star,
      component: <PatternPuzzles onGameComplete={(timeSpent) => handleGameComplete(2, timeSpent)} />
    },
    {
      id: 3,
      name: 'Shape Sorting',
      description: 'Enhance categorization and visual discrimination',
      icon: Trophy,
      component: <ShapeSorting onGameComplete={(timeSpent) => handleGameComplete(3, timeSpent)} />
    },
    {
      id: 4,
      name: 'Counting Fun',
      description: 'Build early math skills through interactive counting',
      icon: Brain,
      component: <CountingFun onGameComplete={(timeSpent) => handleGameComplete(4, timeSpent)} />
    },
    {
      id: 5,
      name: 'Focus Builder',
      description: 'Improve concentration and attention span',
      icon: Clock,
      component: <FocusBuilder onGameComplete={(timeSpent) => handleGameComplete(5, timeSpent)} />
    },
    {
      id: 6,
      name: 'Reaction Time',
      description: 'Test and improve your reaction speed',
      icon: Trophy,
      locked: true
    }
  ];

  useEffect(() => {
    // Load user stats from localStorage or initialize
    const savedStats = localStorage.getItem('gameStats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const handleGameComplete = (gameId: number, timeSpent: number) => {
    const newStats = {
      gamesPlayed: stats.gamesPlayed + 1,
      totalTime: stats.totalTime + timeSpent,
      achievements: stats.achievements + 1
    };
    setStats(newStats);
    localStorage.setItem('gameStats', JSON.stringify(newStats));
  };

  const formatTime = (minutes: number): string => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="free-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome to Your Learning Hub! 🎮</h1>
          <p>Play free games that build cognitive skills while having fun!</p>
          {user && (
            <div className="user-welcome">
              <User size={20} />
              <span>Hello, {user.email}!</span>
            </div>
          )}
        </div>
        
        {/* Stats Overview */}
        <div className="stats-grid">
          <div className="stat-card">
            <Gamepad size={24} />
            <div>
              <h3>{stats.gamesPlayed}</h3>
              <p>Games Played</p>
            </div>
          </div>
          <div className="stat-card">
            <Clock size={24} />
            <div>
              <h3>{formatTime(stats.totalTime)}</h3>
              <p>Learning Time</p>
            </div>
          </div>
          <div className="stat-card">
            <Trophy size={24} />
            <div>
              <h3>{stats.achievements}</h3>
              <p>Achievements</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === 'games' ? 'active' : ''}`}
          onClick={() => setActiveTab('games')}
        >
          <Gamepad size={18} />
          Games
        </button>
        <button 
          className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          <Trophy size={18} />
          Progress
        </button>
        <button 
          className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
          onClick={() => setActiveTab('resources')}
        >
          <Download size={18} />
          Resources
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {activeTab === 'games' && (
          <div className="games-section">
            <h2>Free Cognitive Games</h2>
            <p className="section-description">
              These games are specially designed to build memory, attention, and problem-solving skills through play!
            </p>
            
            <div className="games-grid">
              {freeGames.map((game) => (
                <div key={game.id} className={`game-card ${game.locked ? 'locked' : ''}`}>
                  <div className="game-header">
                    <game.icon size={32} />
                    <div className="game-info">
                      <h3>{game.name}</h3>
                      <p>{game.description}</p>
                    </div>
                    {game.locked && (
                      <div className="lock-badge">
                        <span>🔒 Premium</span>
                      </div>
                    )}
                  </div>
                  
                  {!game.locked && game.component && (
                    <div className="game-preview">
                      {game.component}
                    </div>
                  )}
                  
                  {game.locked && (
                    <div className="upgrade-prompt">
                      <p>Unlock this game and 20+ more with a subscription!</p>
                      <button 
                        className="btn-primary"
                        onClick={() => navigate('/')}
                      >
                        Upgrade Now <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="progress-section">
            <h2>Your Learning Journey</h2>
            <div className="progress-stats">
              <div className="progress-card">
                <h3>🎯 Current Streak</h3>
                <p>Play daily to build your streak!</p>
                <div className="streak-count">0 days</div>
              </div>
              
              <div className="progress-card">
                <h3>📊 Skills Developed</h3>
                <ul className="skills-list">
                  <li>Working Memory: Beginner</li>
                  <li>Attention: Beginner</li>
                  <li>Pattern Recognition: Beginner</li>
                  <li>Math Skills: Beginner</li>
                  <li>Visual Processing: Beginner</li>
                </ul>
              </div>
              
              <div className="progress-card">
                <h3>🏆 Next Achievement</h3>
                <p>Play 5 games to unlock your first badge!</p>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(stats.gamesPlayed / 5) * 100}%` }}
                  ></div>
                </div>
                <span>{stats.gamesPlayed}/5 games</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="resources-section">
            <h2>Free Learning Resources</h2>
            <div className="resources-grid">
              <div className="resource-card">
                <h3>📚 Parent Guide</h3>
                <p>Learn how to support your child's cognitive development</p>
                <button className="btn-secondary">
                  Download Guide
                </button>
              </div>
              
              <div className="resource-card">
                <h3>🎯 Activity Tips</h3>
                <p>Get the most out of playtime with expert tips</p>
                <button className="btn-secondary">
                  View Tips
                </button>
              </div>
              
              <div className="resource-card">
                <h3>📋 Learning Checklist</h3>
                <p>Track developmental milestones</p>
                <button className="btn-secondary">
                  Get Checklist
                </button>
              </div>
            </div>
            
            <div className="upgrade-cta">
              <h3>🚀 Want More?</h3>
              <p>Upgrade to unlock 20+ premium games, detailed progress tracking, and personalized learning paths!</p>
              <button 
                className="btn-primary"
                onClick={() => navigate('/')}
              >
                Explore Premium Features
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer CTA */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <h3>Ready for the full experience?</h3>
          <p>Join thousands of parents who are turning screen time into brain time!</p>
          <div className="footer-actions">
            <button 
              className="btn-primary"
              onClick={() => navigate('/')}
            >
              Upgrade to Premium
            </button>
            <button 
              className="btn-tertiary"
              onClick={() => navigate('/activities')}
            >
              Explore More Activities
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FreeDashboard;
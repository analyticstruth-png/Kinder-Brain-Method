import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FreeDashboard.css';

const FreeDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Get free user from localStorage
  const freeUser = localStorage.getItem('freeUser');
  const user = freeUser ? JSON.parse(freeUser) : null;

  const handleLogout = () => {
    localStorage.removeItem('freeUser');
    navigate('/');
  };

  const handleUpgrade = () => {
    navigate('/');
  };

  const downloadChecklist = () => {
    // Create a simple downloadable checklist
    const checklistContent = `
Kinder Brain Development - Free Milestone Checklist
===================================================

? COGNITIVE MILESTONES:
- [ ] Memory matching games completed
- [ ] Pattern recognition skills
- [ ] Problem-solving abilities
- [ ] Attention span improvement

? LEARNING ACTIVITIES:
- [ ] Try our Memory Match game
- [ ] Explore pattern puzzles
- [ ] Practice shape sorting
- [ ] Download additional worksheets

? PARENT TIPS:
- Play together for 15-20 minutes daily
- Celebrate small achievements
- Provide positive reinforcement
- Track progress weekly

Downloaded on: ${new Date().toLocaleDateString()}
Email: ${user?.email || 'Free User'}
    `;
    
    const blob = new Blob([checklistContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinder-brain-milestone-checklist.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="free-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">🧠</div>
            <h1>Free Dashboard</h1>
          </div>
          <div className="header-right">
            <span className="welcome-text">Welcome, {user?.email || 'Free User'}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="container">
          {/* Welcome Card */}
          <div className="welcome-card">
            <div className="welcome-icon">🎉</div>
            <h2>Welcome to KinderBrain!</h2>
            <p>You're now part of our learning community! Start exploring our free games and resources.</p>
            <div className="welcome-buttons">
              <button onClick={() => navigate('/')} className="primary-btn">
                Play Memory Match
              </button>
              <button onClick={handleUpgrade} className="secondary-btn">
                Explore Premium Features
              </button>
            </div>
          </div>

          {/* Free Features Grid */}
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Memory Match Game</h3>
              <p>Boost your child's memory and concentration with our fun matching game.</p>
              <button onClick={() => navigate('/')} className="feature-btn">
                Play Now →
              </button>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Milestone Checklist</h3>
              <p>Download our free developmental milestone checklist to track progress.</p>
              <button onClick={downloadChecklist} className="feature-btn">
                Download Checklist →
              </button>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🧩</div>
              <h3>Pattern Puzzles</h3>
              <p>Develop logical thinking skills with engaging pattern recognition games.</p>
              <button disabled className="feature-btn disabled">
                Coming Soon
              </button>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Learning Resources</h3>
              <p>Access printable worksheets and educational activities.</p>
              <button disabled className="feature-btn disabled">
                Coming Soon
              </button>
            </div>
          </div>

          {/* Upgrade Section */}
          <div className="upgrade-section">
            <h3>Ready for More? 🚀</h3>
            <p>Upgrade to unlock our full library of cognitive games, progress tracking, and advanced learning features!</p>
            <button onClick={handleUpgrade} className="upgrade-btn">
              Upgrade to Full Access
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FreeDashboard;

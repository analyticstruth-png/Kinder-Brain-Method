import React, { useState, useEffect } from 'react';
import { Users, BookOpen, Award, TrendingUp, Calendar, Gamepad } from 'lucide-react';

interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  grade: string;
  currentLevel: string;
  totalPlayTime: number;
  gamesCompleted: number;
  favoriteSubject: string;
}

const ParentDashboard: React.FC = () => {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [selectedChild, setSelectedChild] = useState<string | null>(null);

  // Sample data - replace with actual API call
  useEffect(() => {
    const sampleChildren: ChildProfile[] = [
      {
        id: '1',
        name: 'Emma',
        age: 7,
        avatar: '👧',
        grade: '2nd Grade',
        currentLevel: 'Advanced Reader',
        totalPlayTime: 1240,
        gamesCompleted: 15,
        favoriteSubject: 'Reading'
      },
      {
        id: '2',
        name: 'Liam',
        age: 5,
        avatar: '👦',
        grade: 'Kindergarten',
        currentLevel: 'Number Explorer',
        totalPlayTime: 860,
        gamesCompleted: 8,
        favoriteSubject: 'Math'
      }
    ];
    setChildren(sampleChildren);
    setSelectedChild(sampleChildren[0]?.id || null);
  }, []);

  const currentChild = children.find(child => child.id === selectedChild);

  return (
    <div className="parent-dashboard">
      <div className="dashboard-header">
        <h1>🏠 Parent Dashboard</h1>
        <p>Track your children's learning journey</p>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-card">
          <Users size={24} />
          <div className="stat-info">
            <h3>{children.length}</h3>
            <p>Children</p>
          </div>
        </div>
        <div className="stat-card">
          <Gamepad size={24} />
          <div className="stat-info">
            <h3>{children.reduce((acc, child) => acc + child.gamesCompleted, 0)}</h3>
            <p>Games Completed</p>
          </div>
        </div>
        <div className="stat-card">
          <Calendar size={24} />
          <div className="stat-info">
            <h3>{Math.round(children.reduce((acc, child) => acc + child.totalPlayTime, 0) / 60)}h</h3>
            <p>Total Learning</p>
          </div>
        </div>
      </div>

      {/* Children Profiles */}
      <div className="children-section">
        <h2>👨‍👩‍👧‍👦 Your Children</h2>
        <div className="children-grid">
          {children.map(child => (
            <div 
              key={child.id}
              className={`child-card ${selectedChild === child.id ? 'active' : ''}`}
              onClick={() => setSelectedChild(child.id)}
            >
              <div className="child-avatar">{child.avatar}</div>
              <div className="child-info">
                <h3>{child.name}</h3>
                <p>{child.grade} • Age {child.age}</p>
                <div className="child-stats">
                  <span>🎮 {child.gamesCompleted} games</span>
                  <span>⏱️ {Math.round(child.totalPlayTime / 60)}h</span>
                </div>
              </div>
            </div>
          ))}
          <div className="child-card add-new">
            <div className="child-avatar">➕</div>
            <div className="child-info">
              <h3>Add Child</h3>
              <p>Add another child profile</p>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Child Progress */}
      {currentChild && (
        <div className="progress-section">
          <h2>📊 {currentChild.name}'s Progress</h2>
          <div className="progress-grid">
            <div className="progress-card">
              <BookOpen size={24} />
              <h3>Current Level</h3>
              <p className="progress-value">{currentChild.currentLevel}</p>
            </div>
            <div className="progress-card">
              <Award size={24} />
              <h3>Favorite Subject</h3>
              <p className="progress-value">{currentChild.favoriteSubject}</p>
            </div>
            <div className="progress-card">
              <TrendingUp size={24} />
              <h3>Learning Streak</h3>
              <p className="progress-value">5 days 🔥</p>
            </div>
            <div className="progress-card">
              <Gamepad size={24} />
              <h3>Games Mastered</h3>
              <p className="progress-value">{currentChild.gamesCompleted}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="actions-section">
        <h2>🚀 Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-button primary">
            <Gamepad size={20} />
            Play Memory Match
          </button>
          <button className="action-button">
            <BookOpen size={20} />
            View Learning Report
          </button>
          <button className="action-button">
            <Users size={20} />
            Manage Profiles
          </button>
          <button className="action-button">
            <Award size={20} />
            Set Learning Goals
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h2>📝 Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">🎮</div>
            <div className="activity-details">
              <p><strong>Emma</strong> completed Memory Match with 95% score</p>
              <span className="activity-time">2 hours ago</span>
            </div>
            <div className="activity-score success">95%</div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">📚</div>
            <div className="activity-details">
              <p><strong>Liam</strong> started Pattern Recognition game</p>
              <span className="activity-time">5 hours ago</span>
            </div>
            <div className="activity-score new">New</div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">🏆</div>
            <div className="activity-details">
              <p><strong>Emma</strong> earned "Math Whiz" badge</p>
              <span className="activity-time">1 day ago</span>
            </div>
            <div className="activity-score badge">🏆</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;

import React from 'react';
import { TrendingUp, Award, Clock, Target } from 'lucide-react';
import './ProgressDashboard.css';

const ProgressDashboard: React.FC = () => {
  const progressData = {
    totalGames: 42,
    averageScore: 78,
    timeSpent: '3.5 hours',
    skillsMastered: 8
  };

  const recentActivity = [
    { game: 'Memory Match', score: 85, date: '2 hours ago' },
    { game: 'Pattern Puzzles', score: 92, date: '1 day ago' },
    { game: 'Counting Fun', score: 76, date: '2 days ago' }
  ];

  return (
    <div className="progress-dashboard">
      <div className="section-header">
        <h2><TrendingUp size={20} /> Learning Progress</h2>
      </div>

      <div className="progress-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <Target size={24} />
          </div>
          <div className="stat-info">
            <h3>{progressData.totalGames}</h3>
            <p>Games Played</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <h3>{progressData.averageScore}%</h3>
            <p>Average Score</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{progressData.timeSpent}</h3>
            <p>Time Learning</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <h3>{progressData.skillsMastered}</h3>
            <p>Skills Mastered</p>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h4>Recent Activity</h4>
        <div className="activity-list">
          {recentActivity.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-game">{activity.game}</div>
              <div className="activity-score">{activity.score}%</div>
              <div className="activity-date">{activity.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;

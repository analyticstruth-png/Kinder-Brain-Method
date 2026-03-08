import React from 'react';
import { TrendingUp, Award, Clock, Target } from 'lucide-react';
import './LearningProgress.css';

const LearningProgress: React.FC = () => {
  const progressData = {
    gamesCompleted: 15,
    averageScore: 72,
    timeLearning: '2.5 hours',
    skillsImproved: 6
  };

  const recentAchievements = [
    { name: 'Memory Master', description: 'Complete 10 memory games', icon: '🧠' },
    { name: 'Pattern Pro', description: 'Solve 5 pattern puzzles', icon: '🔍' },
    { name: 'Counting Champ', description: 'Score 100% in counting', icon: '🔢' }
  ];

  return (
    <div className="learning-progress">
      <div className="section-header">
        <h2><TrendingUp size={20} /> Your Learning Progress</h2>
      </div>

      <div className="progress-overview">
        <div className="progress-card">
          <div className="progress-icon">
            <Target size={24} />
          </div>
          <div className="progress-info">
            <h3>{progressData.gamesCompleted}</h3>
            <p>Games Completed</p>
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-icon">
            <Award size={24} />
          </div>
          <div className="progress-info">
            <h3>{progressData.averageScore}%</h3>
            <p>Average Score</p>
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-icon">
            <Clock size={24} />
          </div>
          <div className="progress-info">
            <h3>{progressData.timeLearning}</h3>
            <p>Time Learning</p>
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-icon">
            <TrendingUp size={24} />
          </div>
          <div className="progress-info">
            <h3>{progressData.skillsImproved}</h3>
            <p>Skills Improved</p>
          </div>
        </div>
      </div>

      <div className="achievements-section">
        <h4>Recent Achievements</h4>
        <div className="achievements-grid">
          {recentAchievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <h5>{achievement.name}</h5>
                <p>{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="progress-note">
        <p>✨ <strong>Upgrade tip:</strong> Get detailed progress tracking for each child with Family Plan!</p>
      </div>
    </div>
  );
};

export default LearningProgress;

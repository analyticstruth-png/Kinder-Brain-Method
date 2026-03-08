import React, { useState } from 'react';
import { CognitiveActivityGenerator } from '../services/CognitiveActivityGenerator';
import { COGNITIVE_SKILLS } from '../data/CurriculumFramework';

const HomeschoolDashboard = () => {
  const [weeklyPlan, setWeeklyPlan] = useState([]);
  const [selectedChild, setSelectedChild] = useState({ name: "My Child", age: 4 });

  const generateWeeklyPlan = () => {
    const plan = CognitiveActivityGenerator.generateDailyPlan(selectedChild.age, []);
    setWeeklyPlan(plan);
  };

  return (
    <div className="homeschool-dashboard" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div className="dashboard-header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'purple', fontSize: '2.5rem' }}>🏠 Homeschool Learning Center</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          Complete cognitive development program for ages 3-6
        </p>
      </div>

      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
        {/* Weekly Plan Section */}
        <div className="weekly-plan-section" style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#333', marginBottom: '15px' }}>📅 This Week's Learning Plan</h2>
          <button 
            onClick={generateWeeklyPlan}
            style={{
              background: 'linear-gradient(45deg, #FF69B4, #9370DB)',
              color: 'white',
              border: 'none',
              padding: '12px 20px',
              borderRadius: '25px',
              fontSize: '16px',
              cursor: 'pointer',
              marginBottom: '20px'
            }}
          >
            🎯 Generate AI-Powered Plan
          </button>
          
          <div className="activities-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {weeklyPlan.map(activity => (
              <div 
                key={activity.id} 
                className="activity-item" 
                style={{
                  border: `2px solid ${activity.character.color}`,
                  padding: '15px',
                  borderRadius: '8px',
                  background: '#f9f9f9'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <div 
                    className="character-badge" 
                    style={{
                      background: activity.character.color,
                      color: 'white',
                      padding: '5px 10px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      marginRight: '10px'
                    }}
                  >
                    {activity.character.character}
                  </div>
                  <h4 style={{ margin: 0, color: '#333' }}>{activity.title}</h4>
                </div>
                <p style={{ margin: '5px 0', color: '#666' }}>{activity.description}</p>
                <p style={{ margin: '5px 0', fontStyle: 'italic', color: activity.character.color }}>
                  "{activity.character.guidance}"
                </p>
                <div className="activity-tags" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <span style={{ background: '#e0e0e0', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>
                    🎯 {activity.skill}
                  </span>
                  <span style={{ background: '#e0e0e0', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>
                    📚 {activity.subject}
                  </span>
                  <span style={{ background: '#e0e0e0', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>
                    ⏱️ {activity.duration}min
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cognitive Skills Progress */}
        <div className="cognitive-skills" style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>🧠 Cognitive Skill Development</h2>
          
          <div className="skills-grid" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {Object.entries(COGNITIVE_SKILLS).map(([category, skills]) => (
              <div key={category} className="skill-category">
                <h3 style={{ color: 'purple', marginBottom: '10px', textTransform: 'capitalize' }}>
                  {category.replace('_', ' ')}
                </h3>
                <div className="subskills" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {skills.map(skill => (
                    <div key={skill} className="skill-progress" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ flex: 1, fontSize: '14px', textTransform: 'capitalize' }}>
                        {skill.replace('_', ' ')}
                      </span>
                      <div className="progress-bar" style={{ flex: 2, background: '#e0e0e0', borderRadius: '10px', height: '8px' }}>
                        <div 
                          className="progress-fill" 
                          style={{
                            width: '25%',
                            background: 'linear-gradient(45deg, #FF69B4, #9370DB)',
                            borderRadius: '10px',
                            height: '100%',
                            transition: 'width 0.3s ease'
                          }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '12px', color: '#666', width: '30px' }}>25%</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeschoolDashboard;

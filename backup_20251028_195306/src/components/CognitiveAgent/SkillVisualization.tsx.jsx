// src/components/CognitiveAgent/SkillVisualization.tsx
import React from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const SkillVisualization: React.FC = () => {
  const skills: Skill[] = [
    { name: 'Language', level: 75, category: 'Cognitive' },
    { name: 'Motor Skills', level: 60, category: 'Physical' },
    { name: 'Social', level: 80, category: 'Emotional' },
    { name: 'Problem Solving', level: 65, category: 'Cognitive' }
  ];

  return (
    <div className="skill-visualization">
      <h3>Development Progress</h3>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress" 
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <span className="skill-category">{skill.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillVisualization;
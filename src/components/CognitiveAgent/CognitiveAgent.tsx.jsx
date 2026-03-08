// src/components/CognitiveAgent/CognitiveAgent.tsx
import React from 'react';
import ConversationInterface from './ConversationInterface';
import QuestionInput from './QuestionInput';
import SkillVisualization from './SkillVisualization';
import './CognitiveAgent.css';

const CognitiveAgent: React.FC = () => {
  return (
    <div className="cognitive-agent">
      <div className="conversation-section">
        <ConversationInterface />
        <QuestionInput />
      </div>
      <div className="visualization-section">
        <SkillVisualization />
      </div>
    </div>
  );
};

export default CognitiveAgent;
import React from 'react';
import { getString } from '../../utils/language';

interface WorldSelectProps {
  onSelectWorld: (world: 'math' | 'science') => void;
  language: 'en' | 'es';
  onBack?: () => void;
}

const WorldSelect: React.FC<WorldSelectProps> = ({ onSelectWorld, language, onBack }) => {
  return (
    <div className="world-select-container">
      <h2>{getString('selectWorld', language)}</h2>
      
      <div className="worlds-grid">
        <div 
          className="world-card math-world"
          onClick={() => onSelectWorld('math')}
        >
          <div className="world-icon">🔢</div>
          <h3>{getString('mathWorld', language)}</h3>
          <p>{getString('worldMath', language)}</p>
          <div className="world-preview">🏙️</div>
        </div>
        
        <div 
          className="world-card science-world"
          onClick={() => onSelectWorld('science')}
        >
          <div className="world-icon">🔬</div>
          <h3>{getString('scienceWorld', language)}</h3>
          <p>{getString('worldScience', language)}</p>
          <div className="world-preview">🌊</div>
        </div>
      </div>
      
      {onBack && (
        <button className="back-button" onClick={onBack}>
          {getString('back', language)}
        </button>
      )}
    </div>
  );
};

export default WorldSelect;
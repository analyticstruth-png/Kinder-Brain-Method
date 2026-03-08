import React from 'react';
import './AcademicLevelSelector.css';

interface AcademicLevelSelectorProps {
  currentGrade: string;
  onGradeChange: (grade: string) => void;
  language: 'en' | 'es';
  subject: 'math' | 'science';
}

const AcademicLevelSelector: React.FC<AcademicLevelSelectorProps> = ({
  currentGrade,
  onGradeChange,
  language,
  subject
}) => {
  const gradeLevels = ['K', '1', '2', '3', '4', '5'];

  return (
    <div className="academic-level-selector">
      <h3 className="selector-title">
        {subject === 'math' ? '🔢 ' : '🔬 '}
        {language === 'en' ? 'Select Grade Level' : 'Selecciona el Grado'}
      </h3>
      <div className="grade-buttons">
        {gradeLevels.map((grade) => (
          <button
            key={grade}
            className={`grade-button ${currentGrade === grade ? 'active' : ''}`}
            onClick={() => onGradeChange(grade)}
          >
            <span className="grade-number">{grade}</span>
            <span className="grade-label">
              {language === 'en' ? `Grade ${grade}` : `Grado ${grade}`}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AcademicLevelSelector;
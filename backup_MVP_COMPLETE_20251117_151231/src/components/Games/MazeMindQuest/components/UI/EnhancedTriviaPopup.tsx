import React, { useState, useEffect } from 'react';
import { Question } from '../../types/game';
import { getString } from '../../utils/language';
import './EnhancedTriviaPopup.css';

interface EnhancedTriviaPopupProps {
  question: Question;
  language: 'en' | 'es';
  onAnswer: (isCorrect: boolean) => void;
}

const EnhancedTriviaPopup: React.FC<EnhancedTriviaPopupProps> = ({
  question,
  language,
  onAnswer
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Safe fallback for undefined question
  const safeQuestion = question || {
    id: 'fallback',
    question: 'What is 1 + 1?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation: '1 + 1 equals 2',
    difficulty: 'easy',
    subject: 'math',
    standard: 'K.OA.A.1'
  };

  // Safe options with fallback
  const options = safeQuestion.options || ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

  useEffect(() => {
    setSelectedAnswer(null);
    setShowExplanation(false);
  }, [question]);

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    const isCorrect = index === safeQuestion.correctAnswer;
    
    setTimeout(() => {
      setShowExplanation(true);
      setTimeout(() => {
        onAnswer(isCorrect);
      }, 3000);
    }, 1000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#2196F3';
    }
  };

  return (
    <div className="enhanced-trivia-popup-overlay">
      <div className="enhanced-trivia-popup">
        <div className="popup-header">
          <div 
            className="difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(safeQuestion.difficulty) }}
          >
            {safeQuestion.difficulty?.toUpperCase() || 'EASY'}
          </div>
          <div className="question-number">
            {getString('question', language)}
          </div>
        </div>

        <div className="question-content">
          <h3 className="question-text">{safeQuestion.question}</h3>
          
          <div className="options-grid">
            {options.map((option, index) => (
              <button
                key={index}
                className={`option-button ${
                  selectedAnswer === index 
                    ? index === safeQuestion.correctAnswer 
                      ? 'correct' 
                      : 'incorrect'
                    : ''
                } ${selectedAnswer !== null && index === safeQuestion.correctAnswer ? 'correct' : ''}`}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          {showExplanation && (
            <div className="explanation-section">
              <div className="explanation-header">
                {selectedAnswer === safeQuestion.correctAnswer 
                  ? '🎉 ' + getString('correct', language) + '!'
                  : '💡 ' + getString('incorrect', language)
                }
              </div>
              <p className="explanation-text">
                {safeQuestion.explanation}
              </p>
            </div>
          )}
        </div>

        {!showExplanation && selectedAnswer !== null && (
          <div className="loading-explanation">
            <div className="spinner"></div>
            <p>{getString('checking', language)}...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedTriviaPopup;

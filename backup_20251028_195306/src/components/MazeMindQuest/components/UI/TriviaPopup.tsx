import React from 'react';
import { TriviaQuestion } from '../../types/game';
import { getString } from '../../utils/language';

interface TriviaPopupProps {
  question: TriviaQuestion;
  language: 'en' | 'es';
  onAnswer: (isCorrect: boolean) => void;
}

const TriviaPopup: React.FC<TriviaPopupProps> = ({ question, language, onAnswer }) => {
  return (
    <div className="trivia-popup-overlay">
      <div className="trivia-popup">
        <h3>{getString('guardianGreeting', language)}</h3>
        <p>{question.question[language]}</p>
        <div className="options">
          {question.options[language].map((option, index) => (
            <button
              key={index}
              className="option-button"
              onClick={() => onAnswer(index === question.correct)}
            >
              {option}
            </button>
          ))}
        </div>
        {question.hint && (
          <div className="hint">
            💡 {question.hint[language]}
          </div>
        )}
      </div>
    </div>
  );
};

export default TriviaPopup;
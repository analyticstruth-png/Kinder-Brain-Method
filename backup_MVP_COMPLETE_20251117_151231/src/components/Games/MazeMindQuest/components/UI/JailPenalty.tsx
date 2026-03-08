import React, { useState, useEffect } from 'react';
import { Question } from '../../types/game';
import { getString } from '../../utils/language';
import './JailPenalty.css';

interface JailPenaltyProps {
  question: Question;
  language: 'en' | 'es';
  onAnswer: (isCorrect: boolean) => void;
}

const JailPenalty: React.FC<JailPenaltyProps> = ({
  question,
  language,
  onAnswer
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(10);

  // Safe fallback for undefined question
  const safeQuestion = question || {
    id: 'jail_fallback',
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
    setTimeLeft(10);
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          if (selectedAnswer === null) {
            onAnswer(false);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [question, onAnswer, selectedAnswer]);

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const isCorrect = index === safeQuestion.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getOptionStatus = (index: number) => {
    if (selectedAnswer === null) return '';
    if (index === safeQuestion.correctAnswer) return 'correct';
    if (index === selectedAnswer && index !== safeQuestion.correctAnswer) return 'incorrect';
    return '';
  };

  return (
    <div className="jail-penalty-overlay">
      <div className="jail-penalty-popup">
        <div className="jail-header">
          <div className="jail-icon">🔒</div>
          <h2>{getString('jailTitle', language)}</h2>
          <div className="time-remaining">
            ⏰ {timeLeft}s
          </div>
        </div>

        <div className="jail-message">
          <p>{getString('jailMessage', language)}</p>
        </div>

        <div className="jail-question">
          <h3>{safeQuestion.question}</h3>
          
          <div className="jail-options">
            {options.map((option, index) => (
              <button
                key={index}
                className={`jail-option ${getOptionStatus(index)}`}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
              >
                <span className="option-number">{index + 1}</span>
                <span className="option-text">{option}</span>
                {getOptionStatus(index) === 'correct' && <span className="status-icon">✅</span>}
                {getOptionStatus(index) === 'incorrect' && <span className="status-icon">❌</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="jail-hint">
          <p>💡 {getString('jailHint', language)}</p>
        </div>

        {selectedAnswer !== null && (
          <div className="jail-feedback">
            <div className={`feedback-message ${selectedAnswer === safeQuestion.correctAnswer ? 'correct' : 'incorrect'}`}>
              {selectedAnswer === safeQuestion.correctAnswer 
                ? '🎉 ' + getString('jailCorrect', language)
                : '💡 ' + getString('jailIncorrect', language)
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JailPenalty;

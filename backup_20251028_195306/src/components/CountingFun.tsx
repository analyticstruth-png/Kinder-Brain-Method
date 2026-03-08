// File: src/components/CountingFun.tsx
import React, { useState, useEffect } from 'react';

interface CountingFunProps {
  onComplete: () => void;
}

const CountingFun: React.FC<CountingFunProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);

  useEffect(() => {
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    // Generate random count between 1 and 10
    const newCount = Math.floor(Math.random() * 10) + 1;
    setCount(newCount);
    setCorrectAnswer(newCount);
    
    // Generate options - mix of numbers and dots
    const newOptions: number[] = [newCount];
    
    // Add 3 wrong answers
    while (newOptions.length < 4) {
      const wrongAnswer = Math.floor(Math.random() * 10) + 1;
      if (!newOptions.includes(wrongAnswer) && wrongAnswer !== newCount) {
        newOptions.push(wrongAnswer);
      }
    }
    
    // Shuffle options
    setOptions(newOptions.sort(() => Math.random() - 0.5));
    setFeedback('');
  };

  const handleAnswer = (selected: number) => {
    if (selected === correctAnswer) {
      setFeedback('correct');
      setScore(prev => prev + 1);
      onComplete();
      setTimeout(() => {
        generateQuestion();
      }, 1000);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setFeedback('');
      }, 1000);
    }
  };

  const renderOption = (option: number) => {
    // Randomly decide whether to show number or dots (50/50 chance)
    const showAsDots = Math.random() > 0.5;
    
    return (
      <button 
        key={option} 
        className="counting-option"
        onClick={() => handleAnswer(option)}
      >
        {showAsDots ? (
          <div className="dots-container">
            {Array.from({ length: option }, (_, i) => (
              <span key={i} className="dot">•</span>
            ))}
          </div>
        ) : (
          <span className="number">{option}</span>
        )}
      </button>
    );
  };

  return (
    <div className="counting-game">
      <div className="game-stats">
        <span>Score: {score}</span>
      </div>
      
      <div className="counting-challenge">
        <h3>How many items do you see?</h3>
        <div className="counting-visual">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className="counting-item">🍎</span>
          ))}
        </div>
      </div>
      
      <div className="counting-options">
        {options.map(renderOption)}
      </div>
      
      {feedback && (
        <div className={`feedback ${feedback}`}>
          {feedback === 'correct' ? '✅ Correct! Great job!' : '❌ Try again!'}
        </div>
      )}
    </div>
  );
};

export default CountingFun;
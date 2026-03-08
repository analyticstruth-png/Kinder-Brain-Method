import React, { useState, useEffect } from 'react';
import './CountingFun.css';

const CountingFun: React.FC = () => {
  const [currentNumber, setCurrentNumber] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  const generateNewQuestion = () => {
    const number = Math.floor(Math.random() * 10) + 1;
    setCurrentNumber(number);
    
    // Generate options including the correct answer
    const correctAnswer = number;
    const wrongAnswers = [
      Math.max(1, correctAnswer - 1),
      Math.min(10, correctAnswer + 1),
      Math.max(1, correctAnswer - 2)
    ].filter(n => n !== correctAnswer);
    
    const allOptions = [correctAnswer, ...wrongAnswers.slice(0, 2)];
    setOptions(allOptions.sort(() => Math.random() - 0.5));
    setSelectedAnswer(null);
    setFeedback('');
  };

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
    if (answer === currentNumber) {
      setFeedback('Correct! 🎉');
      setScore(score + 1);
    } else {
      setFeedback('Try again! 🤔');
    }
    
    setTimeout(generateNewQuestion, 1500);
  };

  useEffect(() => {
    generateNewQuestion();
  }, []);

  const renderItems = () => {
    const items = [];
    for (let i = 0; i < currentNumber; i++) {
      items.push(<span key={i} className="counting-item">⭐</span>);
    }
    return items;
  };

  return (
    <div className="counting-fun">
      <div className="counting-game">
        <h3>Counting Fun! 🔢</h3>
        <p>Count the stars and choose the correct number!</p>
        
        <div className="counting-items">
          {renderItems()}
        </div>

        <div className="answer-options">
          {options.map((option) => (
            <button
              key={option}
              className={`answer-option ${
                selectedAnswer === option 
                  ? option === currentNumber ? 'correct' : 'incorrect'
                  : ''
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`game-feedback ${
            feedback.includes('Correct') ? 'feedback-correct' : 'feedback-incorrect'
          }`}>
            {feedback}
          </div>
        )}

        <div className="game-stats">
          <p>Score: {score}</p>
        </div>

        <button className="new-game-button" onClick={generateNewQuestion}>
          New Question
        </button>
      </div>
    </div>
  );
};

export default CountingFun;

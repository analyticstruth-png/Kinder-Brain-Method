import React, { useState, useEffect } from 'react';
import { Smartphone, Calculator } from 'lucide-react';
import './MathChallenges.css';

const MathChallenges: React.FC = () => {
  const [currentProblem, setCurrentProblem] = useState<{question: string; answer: number; options: number[]} | null>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [feedback, setFeedback] = useState('');

  const generateProblem = () => {
    const operations = ['+', '-', '×'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let num1, num2, answer;
    
    switch(operation) {
      case '+':
        num1 = Math.floor(Math.random() * 50) + 10;
        num2 = Math.floor(Math.random() * 50) + 10;
        answer = num1 + num2;
        break;
      case '-':
        num1 = Math.floor(Math.random() * 50) + 30;
        num2 = Math.floor(Math.random() * 30) + 10;
        answer = num1 - num2;
        break;
      case '×':
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = num1 * num2;
        break;
      default:
        num1 = 0;
        num2 = 0;
        answer = 0;
    }

    const question = `${num1} ${operation} ${num2} = ?`;
    
    // Generate wrong answers
    const options = [answer];
    while (options.length < 4) {
      const wrongAnswer = answer + (Math.floor(Math.random() * 20) - 10);
      if (wrongAnswer !== answer && wrongAnswer > 0 && !options.includes(wrongAnswer)) {
        options.push(wrongAnswer);
      }
    }
    
    setCurrentProblem({
      question,
      answer,
      options: options.sort(() => Math.random() - 0.5)
    });
    setFeedback('');
  };

  useEffect(() => {
    generateProblem();
  }, [level]);

  const handleAnswer = (selectedAnswer: number) => {
    if (!currentProblem) return;

    if (selectedAnswer === currentProblem.answer) {
      setFeedback('Correct! 🎉');
      setScore(prev => prev + (level * 5));
      setTimeout(() => {
        if (score + (level * 5) >= level * 50) {
          setLevel(prev => prev + 1);
        }
        generateProblem();
      }, 1000);
    } else {
      setFeedback('Try again! 🤔');
    }
  };

  return (
    <div className="math-challenges-game">
      <div className="game-header">
        <h3>Math Challenges 🔢</h3>
        <div className="game-stats">
          <div className="stat">
            <span>Level: {level}</span>
            <span>Score: {score}</span>
          </div>
          <div className="mobile-indicator">
            <Smartphone size={14} />
            Touch Friendly
          </div>
        </div>
      </div>

      <div className="game-instructions">
        <p>Solve math problems to advance to higher levels!</p>
      </div>

      {currentProblem && (
        <div className="math-problem">
          <h4 className="problem-text">{currentProblem.question}</h4>
          
          <div className="answer-options">
            {currentProblem.options.map((option, index) => (
              <button
                key={index}
                className="answer-option"
                onClick={() => handleAnswer(option)}
                disabled={feedback !== ''}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      {feedback && (
        <div className={`feedback ${feedback.includes('Correct') ? 'correct' : 'incorrect'}`}>
          {feedback}
        </div>
      )}

      <div className="level-info">
        <p>🎯 <strong>Level {level}:</strong> {level === 1 ? 'Addition & Subtraction' : level === 2 ? 'Multiplication' : 'Advanced Operations'}</p>
      </div>

      <div className="game-tips">
        <p>💡 <strong>Math Skills:</strong> This game builds arithmetic fluency and problem-solving!</p>
      </div>
    </div>
  );
};

export default MathChallenges;

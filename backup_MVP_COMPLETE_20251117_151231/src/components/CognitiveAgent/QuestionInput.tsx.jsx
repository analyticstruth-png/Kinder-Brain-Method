// src/components/CognitiveAgent/QuestionInput.tsx
import React, { useState } from 'react';

interface QuestionInputProps {
  onSendMessage?: (message: string) => void;
}

const QuestionInput: React.FC<QuestionInputProps> = ({ onSendMessage }) => {
  const [question, setQuestion] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim() && onSendMessage) {
      onSendMessage(question.trim());
      setQuestion('');
    }
  };

  return (
    <form className="question-input" onSubmit={handleSubmit}>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask about your child's development..."
        className="question-field"
      />
      <button type="submit" className="send-button">
        Send
      </button>
    </form>
  );
};

export default QuestionInput;
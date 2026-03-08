// src/components/CognitiveAgent/ConversationInterface.tsx
import React from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

const ConversationInterface: React.FC = () => {
  const messages: Message[] = [
    // Sample data - replace with actual data from context/API
    {
      id: '1',
      text: 'Hello! How can I help with your child\'s development today?',
      sender: 'agent',
      timestamp: new Date()
    }
  ];

  return (
    <div className="conversation-interface">
      <div className="messages-container">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <p>{message.text}</p>
            <span className="timestamp">
              {message.timestamp.toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationInterface;
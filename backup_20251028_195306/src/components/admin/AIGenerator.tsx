// src/components/admin/AIGenerator.tsx
import React from 'react';
import api from '../../lib/api';

interface AIGeneratorProps {
  contentType: 'blog' | 'newsletter' | 'activity' | 'worksheet' | 'lesson-plan';
  onGenerate: (content: any) => void;
  disabled?: boolean;
}

const AIGenerator: React.FC<AIGeneratorProps> = ({ contentType, onGenerate, disabled }) => {
  const generateContent = async () => {
    const topic = prompt(`Enter topic for ${contentType}:`);
    if (!topic) return;

    try {
      const response = await api.post(`/ai/generate-${contentType}`, { topic });
      onGenerate(response.data);
    } catch (error) {
      alert(`Failed to generate ${contentType}`);
      console.error('AI generation error:', error);
    }
  };

  const buttonLabels = {
    blog: '✨ Generate Blog Post',
    newsletter: '📧 Generate Newsletter',
    activity: '🎯 Generate Activity',
    worksheet: '📝 Generate Worksheet',
    'lesson-plan': '📚 Generate Lesson Plan'
  };

  return (
    <button
      onClick={generateContent}
      disabled={disabled}
      style={{
        padding: '8px 16px',
        border: 'none',
        background: disabled ? '#9ca3af' : '#10b981',
        color: 'white',
        borderRadius: '4px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        marginBottom: '16px'
      }}
    >
      {buttonLabels[contentType]}
    </button>
  );
};

export default AIGenerator;
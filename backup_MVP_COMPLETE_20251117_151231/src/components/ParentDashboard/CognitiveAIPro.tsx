// src/components/ParentDashboard/CognitiveAIPro.tsx
import React from 'react';
import { Subscription } from '../../types/parentTypes';

interface CognitiveAIProProps {
  subscription: Subscription | null;
}

const CognitiveAIPro: React.FC<CognitiveAIProProps> = ({ subscription }) => {
  const hasAIProAccess = subscription?.plan.includes('pro') || subscription?.plan.includes('premium') || subscription?.plan === 'parent';

  const aiFeatures = [
    {
      title: "Personalized Learning Plans",
      description: "AI-generated activities tailored to your child's progress",
      icon: "🎯"
    },
    {
      title: "Progress Analytics", 
      description: "Deep insights into cognitive development patterns",
      icon: "📊"
    },
    {
      title: "Skill Gap Detection",
      description: "Identify areas needing additional focus",
      icon: "🔍"
    },
    {
      title: "Activity Recommendations",
      description: "Smart suggestions based on learning style",
      icon: "💡"
    }
  ];

  if (!hasAIProAccess) {
    return (
      <div className="cognitive-ai-pro bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-8 text-center">
        <div className="ai-icon text-6xl mb-4">🤖</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Cognitive AI Pro</h2>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Unlock advanced AI-powered insights and personalized learning recommendations 
          for your child's cognitive development journey.
        </p>
        <div className="preview-features mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">AI Features Include:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {aiFeatures.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span>{feature.icon}</span>
                <span>{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105">
          Upgrade to Premium +
        </button>
      </div>
    );
  }

  return (
    <div className="cognitive-ai-pro bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="ai-icon-active text-4xl">🤖</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Cognitive AI Pro</h2>
            <p className="text-green-600 font-medium">Active • {subscription?.plan} Plan</p>
          </div>
        </div>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
          AI Assistant Ready
        </div>
      </div>

      <div className="ai-features-grid grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {aiFeatures.map((feature, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl">{feature.icon}</span>
              <h3 className="font-semibold text-gray-800">{feature.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="ai-chat-interface bg-gray-50 rounded-lg p-4 border border-gray-300">
        <h3 className="font-semibold text-gray-800 mb-3">Ask AI Assistant</h3>
        <div className="flex space-x-3">
          <input 
            type="text" 
            placeholder="Ask about learning progress, activity suggestions..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            Ask
          </button>
        </div>
        <div className="quick-questions mt-3 flex flex-wrap gap-2">
          {[
            "Suggest activities for memory improvement",
            "How is my child's progress in math?",
            "Recommend resources for focus building"
          ].map((question, index) => (
            <button 
              key={index}
              className="bg-white border border-gray-300 px-3 py-1 rounded-full text-sm hover:bg-gray-100 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CognitiveAIPro;
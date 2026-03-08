import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const CognitiveAgentPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cognitive AI Agent</h1>
          <p className="text-xl text-gray-600 mb-8">
            Our AI assistant is coming soon! This feature will provide personalized learning recommendations.
          </p>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-6xl mb-4">??</div>
            <p className="text-gray-600 mb-6">
              The Cognitive AI Agent will analyze your child's progress and provide tailored activity suggestions.
            </p>
            <button 
              onClick={() => navigate('/')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CognitiveAgentPage;

import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const FreeDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleUpgrade = () => {
    navigate('/');
  };

  return (
    <div className="free-dashboard min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="dashboard-header bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
              <h1 className="text-2xl font-bold text-gray-900">Free Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name || user?.email}</span>
              <button 
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center mb-8">
            <div className="text-6xl mb-4">??</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to KinderBrain!</h2>
            <p className="text-gray-600 mb-6 text-lg">
              You're now part of our learning community! Start exploring our free games and resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/cognitive-agent')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Try Cognitive Agent
              </button>
              <button 
                onClick={handleUpgrade}
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                Explore Premium Features
              </button>
            </div>
          </div>

          {/* Free Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-3xl mb-4">??</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cognitive Agent</h3>
              <p className="text-gray-600 mb-4">
                Chat with our AI assistant to get personalized learning recommendations.
              </p>
              <button 
                onClick={() => navigate('/cognitive-agent')}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Try Now ?
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-3xl mb-4">??</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Learning Resources</h3>
              <p className="text-gray-600 mb-4">
                Access free checklists and resources to support your child's development.
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-semibold">
                Download Resources ?
              </button>
            </div>
          </div>

          {/* Upgrade CTA */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready for More? ??</h3>
            <p className="mb-6 text-blue-100">
              Upgrade to unlock our full library of cognitive games, progress tracking, 
              and advanced learning features!
            </p>
            <button 
              onClick={handleUpgrade}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
            >
              Upgrade to Full Access
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FreeDashboard;

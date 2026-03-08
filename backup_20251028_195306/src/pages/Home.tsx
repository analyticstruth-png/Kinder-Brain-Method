import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Welcome to Kinder Brain Development! 🎉
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Choose your path to start the learning adventure
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-green-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                🧒 Free Games & Activities
              </h2>
              <p className="text-gray-600 mb-4">
                Access our 4 free games and start playing immediately. Perfect for trying out the platform!
              </p>
              <button 
                onClick={() => navigate('/activities')}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Play Free Games
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                👨‍👩‍👧‍👦 Parent Dashboard
              </h2>
              <p className="text-gray-600 mb-4">
                Access the full library, track progress, and unlock offline play with our Parent Plan.
              </p>
              <button 
                onClick={() => navigate('/parent-dashboard')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Go to Dashboard
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-purple-200">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              🏫 Teacher Dashboard (Coming Soon)
            </h2>
            <p className="text-gray-600 mb-4">
              Manage multiple students, track classroom progress, and access educational resources.
            </p>
            <button 
              onClick={() => navigate('/teacher-dashboard')}
              className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-lg transition-colors opacity-50 cursor-not-allowed"
              disabled
            >
              Coming Soon
            </button>
          </div>

          <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              🎁 Free Age Milestone Checklist
            </h3>
            <p className="text-yellow-700">
              Don't forget to download your free Age Milestone Checklist! It's automatically sent to your email when you sign up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
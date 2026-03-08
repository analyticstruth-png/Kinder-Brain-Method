// src/components/ParentDashboard/ParentDashboard.tsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import SubscriptionCard from './SubscriptionCard';
import ProgressCard from './ProgressCard';
import ActivitiesCard from './ActivitiesCard';
import ChildrenSection from './ChildrenSection';
import ResourceAccess from './ResourceAccess';
import CognitiveAIPro from './CognitiveAIPro';
import GameSelection from './GameSelection'; // NEW: Import games section
import { Child, Activity, Subscription, Resource } from '../../types/parentTypes';

const ParentDashboard: React.FC = () => {
  const { user: authUser } = useAuth();
  const [user, setUser] = useState<any>(null);
  const [children, setChildren] = useState<Child[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Add games to mock data
  const mockData = {
    user: {
      id: '1',
      email: authUser?.email || 'parent@example.com',
      name: 'Parent User',
      role: 'parent' as const,
      avatar: '',
      lastLogin: new Date().toISOString()
    },
    children: [
      { 
        id: '1', 
        name: 'Emma', 
        age: 5, 
        avatar: '', 
        progress: 75,
        parentId: '1'
      },
      { 
        id: '2', 
        name: 'Liam', 
        age: 3, 
        avatar: '', 
        progress: 60,
        parentId: '1'
      }
    ],
    activities: [
      { 
        id: '1', 
        title: 'Memory Match', 
        description: 'Improve working memory',
        category: 'memory',
        ageRange: '3-5',
        isPremium: false
      },
      { 
        id: '2', 
        title: 'Pattern Puzzles', 
        description: 'Develop pattern recognition',
        category: 'logic', 
        ageRange: '3-5',
        isPremium: true
      }
    ],
    games: [ // NEW: Add games data
      {
        id: 'honor-rollers',
        name: 'Honor Rollers',
        description: 'Learn academic concepts while earning rewards',
        icon: '🎓',
        ageRange: '5-7',
        skills: ['Math', 'Reading', 'Financial Literacy'],
        isPremium: true
      },
      {
        id: 'maze-mind-quest',
        name: 'Maze Mind Quest',
        description: 'Develop problem-solving skills through maze challenges',
        icon: '🧩',
        ageRange: '4-6',
        skills: ['Problem Solving', 'Spatial Awareness'],
        isPremium: true
      }
    ],
    subscription: {
      id: '1',
      plan: 'parent',
      status: 'active' as const,
      price: 29.99,
      interval: 'month' as const,
      currentPeriodEnd: '2024-02-15'
    },
    resources: [
      { 
        id: '1', 
        name: 'Learning Worksheets', 
        description: 'Printable cognitive activities',
        category: 'printable',
        ageRange: '3-5',
        duration: 15,
        difficulty: 'beginner',
        isPremium: false
      },
      { 
        id: '2', 
        name: 'Progress Reports', 
        description: 'Detailed learning analytics',
        category: 'analytics',
        ageRange: '3-8', 
        duration: 5,
        difficulty: 'all',
        isPremium: true
      }
    ]
  };

  // ... rest of your existing useEffect and loading logic

  return (
    <div className="parent-dashboard min-h-screen bg-gray-50">
      {/* Header - unchanged */}
      <header className="dashboard-header bg-white shadow-sm border-b">
        {/* Your existing header content */}
      </header>

      {/* Navigation Tabs - ADD GAMES TAB */}
      <nav className="dashboard-nav bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1">
            <button 
              className={`nav-btn px-4 py-3 font-medium rounded-t-lg transition-colors ${
                activeTab === 'overview' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`nav-btn px-4 py-3 font-medium rounded-t-lg transition-colors ${
                activeTab === 'progress' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('progress')}
            >
              📈 Progress
            </button>
            <button 
              className={`nav-btn px-4 py-3 font-medium rounded-t-lg transition-colors ${
                activeTab === 'games'  // NEW: Games tab
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('games')}
            >
              🎮 Games
            </button>
            <button 
              className={`nav-btn px-4 py-3 font-medium rounded-t-lg transition-colors ${
                activeTab === 'resources' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('resources')}
            >
              📚 Resources
            </button>
            <button 
              className={`nav-btn px-4 py-3 font-medium rounded-t-lg transition-colors ${
                activeTab === 'ai' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('ai')}
            >
              🤖 AI Assistant
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content - ADD GAMES SECTION */}
      <main className="dashboard-main max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'overview' && (
          <div className="overview-grid grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="overview-column space-y-6">
              <ChildrenSection children={children} />
              <ActivitiesCard activities={activities} />
            </div>
            <div className="overview-column space-y-6">
              <SubscriptionCard subscription={subscription} />
              <ProgressCard activities={activities} />
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="progress-content">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Progress Tracking</h2>
            <ProgressCard activities={activities} detailed={true} />
          </div>
        )}

        {/* NEW: Games Tab Content */}
        {activeTab === 'games' && (
          <div className="games-content">
            <GamesSection games={mockData.games} subscription={subscription} />
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="resources-content">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Resources</h2>
            <ResourceAccess resources={resources} />
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="ai-content">
            <CognitiveAIPro subscription={subscription} />
          </div>
        )}
      </main>

      {/* Quick Actions - UPDATE WITH GAMES */}
      <footer className="dashboard-footer bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h3 className="text-lg font-semibold mb-4 text-center">Quick Actions</h3>
          <div className="action-buttons flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button 
              className="action-btn bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
              onClick={() => setActiveTab('games')} // Go to games tab
            >
              🎮 Play Learning Games
            </button>
            <button className="action-btn bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center">
              📊 View Progress Report
            </button>
            <button className="action-btn bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center">
              📚 Browse Resources
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ParentDashboard;
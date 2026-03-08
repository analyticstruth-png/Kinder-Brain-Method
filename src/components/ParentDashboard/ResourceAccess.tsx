// src/components/ParentDashboard/ResourceAccess.tsx
import React from 'react';
import { Resource } from '../../types/parentTypes';

interface ResourceAccessProps {
  resources: Resource[];
}

const ResourceAccess: React.FC<ResourceAccessProps> = ({ resources }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'printable': return '🖨️';
      case 'analytics': return '📊';
      case 'educational': return '📚';
      case 'games': return '🎮';
      default: return '📁';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="resource-access bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Learning Resources</h3>
        <div className="flex space-x-2">
          <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm hover:bg-gray-200">
            Filter
          </button>
          <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600">
            Sort
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((resource) => (
          <div key={resource.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="text-2xl">{getCategoryIcon(resource.category)}</div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                resource.isPremium 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {resource.isPremium ? 'Premium' : 'Free'}
              </span>
            </div>
            
            <h4 className="font-semibold text-gray-800 mb-2">{resource.name}</h4>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{resource.description}</p>
            
            <div className="resource-meta space-y-2 mb-4">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Age:</span>
                <span className="font-medium">{resource.ageRange}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Duration:</span>
                <span className="font-medium">{resource.duration} min</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Difficulty:</span>
                <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(resource.difficulty)}`}>
                  {resource.difficulty}
                </span>
              </div>
            </div>
            
            <button 
              className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
                resource.isPremium 
                  ? 'bg-purple-500 text-white hover:bg-purple-600' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {resource.isPremium ? 'Access Premium' : 'Get Resource'}
            </button>
          </div>
        ))}
        
        {resources.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">📚</div>
            <p>No resources available</p>
            <p className="text-sm mt-1">Check back later for new learning materials</p>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-center">
        <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors">
          Load More Resources
        </button>
      </div>
    </div>
  );
};

export default ResourceAccess;
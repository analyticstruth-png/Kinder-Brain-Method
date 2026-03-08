// src/components/ParentDashboard/ActivitiesCard.tsx
import React from 'react';
import { Activity } from '../../types/parentTypes';

interface ActivitiesCardProps {
  activities: Activity[];
}

const ActivitiesCard: React.FC<ActivitiesCardProps> = ({ activities }) => {
  return (
    <div className="activities-card bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Recent Activities</h3>
        <span className="text-blue-500 text-sm">View All</span>
      </div>
      
      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-sm">
                  {activity.category === 'memory' ? '🧠' : 
                   activity.category === 'logic' ? '🔍' : 
                   activity.category === 'math' ? '🔢' : '🎯'}
                </span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{activity.title}</h4>
                <p className="text-sm text-gray-600">{activity.description}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                activity.isPremium 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {activity.isPremium ? 'Premium' : 'Free'}
              </span>
              <p className="text-xs text-gray-500 mt-1">{activity.ageRange}</p>
            </div>
          </div>
        ))}
        
        {activities.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">🎯</div>
            <p>No activities yet</p>
            <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600">
              Browse Activities
            </button>
          </div>
        )}
      </div>
      
      <button className="w-full mt-4 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium">
        + Add New Activity
      </button>
    </div>
  );
};

export default ActivitiesCard;
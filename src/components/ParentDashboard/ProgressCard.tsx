// src/components/ParentDashboard/ProgressCard.tsx
import React from 'react';
import { Activity } from '../../types/parentTypes';

interface ProgressCardProps {
  activities: Activity[];
  detailed?: boolean;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ activities, detailed = false }) => {
  const completedActivities = activities.filter(activity => 
    // For demo, consider some activities as completed based on ID
    parseInt(activity.id) % 2 === 0
  );
  
  const completionRate = activities.length > 0 
    ? Math.round((completedActivities.length / activities.length) * 100) 
    : 0;

  if (detailed) {
    return (
      <div className="progress-card bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Detailed Progress</h3>
        
        <div className="completion-stats mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Completion Rate</span>
            <span className="text-2xl font-bold text-green-600">{completionRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>

        <div className="activities-breakdown">
          <h4 className="font-semibold mb-3">Activities by Category</h4>
          <div className="space-y-3">
            {['memory', 'logic', 'math'].map(category => {
              const categoryActivities = activities.filter(a => a.category === category);
              const completed = categoryActivities.filter(a => parseInt(a.id) % 2 === 0);
              const rate = categoryActivities.length > 0 
                ? Math.round((completed.length / categoryActivities.length) * 100) 
                : 0;
              
              return (
                <div key={category} className="flex justify-between items-center">
                  <span className="capitalize text-gray-700">{category}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-10">{rate}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="progress-card bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4">Learning Progress</h3>
      
      <div className="completion-rate text-center mb-4">
        <div className="text-4xl font-bold text-green-600 mb-2">{completionRate}%</div>
        <p className="text-gray-600">Activities Completed</p>
      </div>
      
      <div className="progress-visual mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-1000"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>
      
      <div className="stats-grid grid grid-cols-2 gap-4 text-center">
        <div className="stat">
          <div className="text-2xl font-bold text-blue-600">{activities.length}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="stat">
          <div className="text-2xl font-bold text-green-600">{completedActivities.length}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>
      
      <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium">
        View Full Report
      </button>
    </div>
  );
};

export default ProgressCard;
// src/components/ParentDashboard/ChildCard.tsx
import React from 'react';
import { Child } from '../../types/parentTypes';

interface ChildCardProps {
  child: Child;
  onEdit?: (child: Child) => void;
  onDelete?: (childId: string) => void;
}

const ChildCard: React.FC<ChildCardProps> = ({ child, onEdit, onDelete }) => {
  // Safe ID conversion for avatar generation
  const numericId = child.id ? parseInt(child.id.replace(/\D/g, '')) || 0 : 0;
  const gender = numericId % 2 === 0 ? 'girl' : 'boy';
  const imageId = (numericId % 10) + 1;

  return (
    <div className="child-card bg-white rounded-lg shadow-md p-4">
      <div className="child-card-header flex justify-between items-center mb-3">
        <span className="text-sm text-gray-500">Child Profile</span>
        {(onEdit || onDelete) && (
          <div className="flex space-x-2">
            {onEdit && (
              <button
                onClick={() => onEdit(child)}
                className="text-blue-500 hover:text-blue-700 text-sm"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(child.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
      
      <img 
        src={child.avatar || `https://randomuser.me/api/portraits/children/${gender}/${imageId}.jpg`} 
        alt={`${child.name}'s avatar`} 
        className="child-avatar w-16 h-16 rounded-full mx-auto mb-3 object-cover" 
      />
      
      <div className="child-card-body text-center">
        <h4 className="child-name text-lg font-semibold text-gray-800">{child.name}</h4>
        <p className="child-age text-gray-600 mb-2">{child.age} years old</p>
        <p className="text-sm text-gray-700 mb-2">Progress: {child.progress}% completed</p>
        
        <div className="progress-bar bg-gray-200 rounded-full h-2 mb-3">
          <div 
            className="progress bg-green-500 h-2 rounded-full transition-all duration-300" 
            style={{width: `${child.progress}%`}}
          ></div>
        </div>
        
        <button className="btn btn-primary bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full">
          View Progress
        </button>
      </div>
    </div>
  );
};

export default ChildCard;
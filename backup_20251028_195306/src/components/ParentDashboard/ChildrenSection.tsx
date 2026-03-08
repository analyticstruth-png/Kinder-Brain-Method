// src/components/ParentDashboard/ChildrenSection.tsx
import React from 'react';
import { Child } from '../../types/parentTypes';
import ChildCard from './ChildCard';

interface ChildrenSectionProps {
  children: Child[];
}

const ChildrenSection: React.FC<ChildrenSectionProps> = ({ children }) => {
  const handleEditChild = (child: Child) => {
    console.log('Edit child:', child);
    // Implement edit functionality
  };

  const handleDeleteChild = (childId: string) => {
    console.log('Delete child:', childId);
    // Implement delete functionality
  };

  return (
    <div className="children-section bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">My Children</h3>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
          + Add Child
        </button>
      </div>
      
      {children.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {children.map((child) => (
            <ChildCard 
              key={child.id} 
              child={child}
              onEdit={handleEditChild}
              onDelete={handleDeleteChild}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">👶</div>
          <p className="mb-4">No children added yet</p>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
            Add Your First Child
          </button>
        </div>
      )}
      
      <div className="mt-4 text-sm text-gray-600">
        <p>Track each child's individual progress and customize their learning journey.</p>
      </div>
    </div>
  );
};

export default ChildrenSection;
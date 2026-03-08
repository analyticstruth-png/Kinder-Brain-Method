import React from 'react';
import ProtectedRoute from '../Auth/ProtectedRoute';

const TeacherDashboard: React.FC = () => {
  return (
    <ProtectedRoute>
      <div className="teacher-dashboard min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">👩‍🏫</div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Teacher Dashboard</h1>
              <p className="text-gray-600 text-lg">
                Welcome to your teacher portal! This area is for educators with active subscriptions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="feature-card bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-3 text-xl">Student Management</h3>
                <p className="text-blue-600">Manage up to 30 students in your classroom with individual progress tracking</p>
              </div>
              
              <div className="feature-card bg-green-50 p-6 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-800 mb-3 text-xl">Progress Reports</h3>
                <p className="text-green-600">Track student progress, achievements, and learning analytics</p>
              </div>
              
              <div className="feature-card bg-purple-50 p-6 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-purple-800 mb-3 text-xl">Lesson Plans</h3>
                <p className="text-purple-600">Access curated lesson plans, activities, and teaching resources</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                Explore Teacher Resources
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default TeacherDashboard;
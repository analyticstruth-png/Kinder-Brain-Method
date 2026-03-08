import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Landing from './pages/Landing';
import Home from './pages/Home';
import ParentDashboard from './components/ParentDashboard/ParentDashboard';
import TeacherDashboard from './components/TeacherDashboard/TeacherDashboard';
import '@fortawesome/fontawesome-free/css/all.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className='App'>
          <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/home' element={<Home />} />
            <Route 
              path='/parent-dashboard' 
              element={
                <ProtectedRoute requiredRole='parent'>
                  <ParentDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path='/teacher-dashboard' 
              element={
                <ProtectedRoute requiredRole='teacher'>
                  <TeacherDashboard />
                </ProtectedRoute>
              } 
            />
            {/* Free dashboard route for users who sign up via email capture */}
            <Route 
              path='/free-dashboard' 
              element={
                <ProtectedRoute>
                  <ParentDashboard isFreeTier={true} />
                </ProtectedRoute>
              } 
            />
            <Route path='*' element={<Landing />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireSubscription?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireSubscription = false 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    // Check for free user in localStorage
    const freeUserData = localStorage.getItem('freeUser');
    
    if (freeUserData) {
      try {
        const user = JSON.parse(freeUserData);
        if (user.email && user.email.includes('@')) {
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error parsing free user data:', error);
      }
    }

    // Check for paid user
    const paidUserData = localStorage.getItem('paidUser');
    if (paidUserData) {
      try {
        const user = JSON.parse(paidUserData);
        if (user.email && user.email.includes('@') && user.isPaidUser) {
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error parsing paid user data:', error);
      }
    }

    // If subscription required but no valid paid user, redirect
    if (requireSubscription && !paidUserData) {
      setIsAuthenticated(false);
      setIsLoading(false);
      return;
    }

    setIsAuthenticated(false);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Checking access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (requireSubscription) {
      return <Navigate to="/subscribe" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

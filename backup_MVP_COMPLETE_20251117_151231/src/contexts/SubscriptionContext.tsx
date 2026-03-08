// File: src/contexts/SubscriptionContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from './AuthContext';

interface SubscriptionContextType {
  intendedPlan: string | null;
  setSubscriptionIntent: (plan: string) => void;
  clearSubscriptionIntent: () => void;
  hasActiveSubscription: boolean;
  userRole: string | null;
  isLoading: boolean;
  subscriptionData: any | null;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

interface SubscriptionProviderProps {
  children: ReactNode;
}

export const SubscriptionProvider: React.FC<SubscriptionProviderProps> = ({ children }) => {
  const [intendedPlan, setIntendedPlan] = useState<string | null>(null);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [subscriptionData, setSubscriptionData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuth();

  // Set subscription intent
  const setSubscriptionIntent = (plan: string) => {
    setIntendedPlan(plan);
    localStorage.setItem('subscriptionIntent', plan);
  };

  // Clear subscription intent
  const clearSubscriptionIntent = () => {
    setIntendedPlan(null);
    localStorage.removeItem('subscriptionIntent');
  };

  // Load subscription data from backend when user changes
  useEffect(() => {
    const loadSubscriptionData = async () => {
      try {
        // Load intended plan from localStorage
        const savedIntent = localStorage.getItem('subscriptionIntent');
        if (savedIntent) {
          setIntendedPlan(savedIntent);
        }

        // If user is authenticated, check their actual subscription status
        if (user) {
          const token = localStorage.getItem('authToken');
          if (token) {
            const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
            
            try {
              // Fetch actual subscription data from backend
              const response = await fetch(`${API_BASE}/api/subscriptions`, {
                headers: {
                  'Authorization': `Bearer ${token}`
                }
              });

              if (response.ok) {
                const subscription = await response.json();
                setSubscriptionData(subscription);
                
                // Set subscription status based on real data
                if (subscription && subscription.status === 'active') {
                  setHasActiveSubscription(true);
                  setUserRole(user.role || 'parent');
                } else {
                  setHasActiveSubscription(false);
                  setUserRole(null);
                }
              } else {
                // If no subscription found, user doesn't have active subscription
                setHasActiveSubscription(false);
                setUserRole(null);
              }
            } catch (fetchError) {
              console.warn('Failed to fetch subscription:', fetchError);
              setHasActiveSubscription(false);
              setUserRole(null);
            }
          }
        } else {
          // No user, no subscription
          setHasActiveSubscription(false);
          setUserRole(null);
          setSubscriptionData(null);
        }
      } catch (error) {
        console.error('Error loading subscription data:', error);
        setHasActiveSubscription(false);
        setUserRole(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadSubscriptionData();
  }, [user]);

  const value: SubscriptionContextType = {
    intendedPlan,
    setSubscriptionIntent,
    clearSubscriptionIntent,
    hasActiveSubscription,
    userRole,
    isLoading,
    subscriptionData
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};
// src/contexts/AuthContext.tsx - PRODUCTION READY
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { authService, type LoginCredentials, type RegisterData } from '../services/AuthService';
import { subscriptionService } from '../services/SubscriptionService';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'parent' | 'teacher' | 'admin';
  createdAt?: string;
}

export interface Subscription {
  id: string;
  status: 'active' | 'canceled' | 'past_due' | 'deleted';
  plan: 'free' | 'parent' | 'teacher';
  currentPeriodEnd?: string;
}

export interface AuthContextType {
  user: User | null;
  subscription: Subscription | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string, role: 'parent' | 'teacher') => Promise<boolean>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state - runs once on app start
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      // Check if we have a stored user first (fast)
      const storedUser = authService.getUser();
      if (storedUser) {
        setUser(storedUser);
        
        // Then verify with server and get subscription
        const currentUser = await authService.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
          const userSubscription = await subscriptionService.checkSubscriptionStatus();
          setSubscription(userSubscription);
        } else {
          // Token is invalid, clear auth
          authService.logout();
          setUser(null);
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      authService.logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      const { user: userData } = await authService.login({ email, password });
      setUser(userData);
      
      // Get subscription after successful login
      const userSubscription = await subscriptionService.checkSubscriptionStatus();
      setSubscription(userSubscription);
      
      return true;
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, role: 'parent' | 'teacher'): Promise<boolean> => {
    try {
      setLoading(true);
      const { user: userData } = await authService.register({ email, password, name, role });
      setUser(userData);
      setSubscription(null); // New users don't have subscription yet
      return true;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setSubscription(null);
  };

  const refreshAuth = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
        const userSubscription = await subscriptionService.checkSubscriptionStatus();
        setSubscription(userSubscription);
      } else {
        logout();
      }
    } catch (error) {
      console.error('Auth refresh error:', error);
      logout();
    }
  };

  const value: AuthContextType = {
    user,
    subscription,
    loading,
    login,
    register,
    logout,
    refreshAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

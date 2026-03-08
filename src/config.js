// Frontend configuration - No API keys or secrets here!
export const config = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  WS_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:3001',
  
  // App Info
  APP_VERSION: '1.2.0',
  APP_NAME: 'Kinder Brain Development',
  
  // Feature Flags
  FEATURES: {
    AI_GENERATION: true,
    OFFLINE_MODE: true,
    PROGRESS_TRACKING: true,
    FREEMIUM_FLOW: true,
    STRIPE_PAYMENTS: true,
    PWA_SUPPORT: true
  },
  
  // Application Routes
  ROUTES: {
    HOME: '/',
    BLOG: '/blog',
    ACTIVITIES: '/activities',
    PROGRESS: '/progress',
    DASHBOARD: '/dashboard',
    PRICING: '/pricing',
    ACCOUNT: '/account',
    FREE_SIGNUP: '/free-signup'
  },
  
  // Subscription Plans
  PLANS: {
    FREE: {
      id: 'free',
      name: 'Free Plan',
      price: 0,
      features: [
        '4 Free Games',
        'Age Milestone Checklist',
        'Basic Progress Tracking'
      ]
    },
    PARENT: {
      id: 'parent',
      name: 'Parent Plan',
      price: 7.99,
      features: [
        'Full Games Library',
        'Offline Access',
        'Advanced Progress Tracking',
        'Printable Worksheets',
        'Priority Support'
      ]
    },
    TEACHER: {
      id: 'teacher',
      name: 'Teacher Plan',
      price: 24.99,
      features: [
        'Everything in Parent Plan',
        'Student Management',
        'Classroom Analytics',
        'Lesson Planning Tools',
        'Multi-Device Support'
      ],
      comingSoon: true
    }
  },
  
  // Game Configuration
  GAMES: {
    FREE_GAME_COUNT: 4,
    CATEGORIES: [
      'Executive Function',
      'Language & Listening',
      'Early Math',
      'Visual-Spatial',
      'Fine Motor',
      'Social-Emotional'
    ]
  },
  
  // Local Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: 'kinder_auth_token',
    USER_DATA: 'kinder_user_data',
    PROGRESS_DATA: 'kinder_progress_data',
    OFFLINE_DATA: 'kinder_offline_cache'
  },
  
  // Cache Configuration
  CACHE: {
    DEFAULT_TTL: 3600000, // 1 hour in milliseconds
    OFFLINE_TTL: 86400000 // 24 hours in milliseconds
  }
};

// Export individual constants for easier imports
export const API_BASE_URL = config.API_BASE_URL;
export const APP_VERSION = config.APP_VERSION;
export const FEATURES = config.FEATURES;
export const ROUTES = config.ROUTES;
export const PLANS = config.PLANS;
export const STORAGE_KEYS = config.STORAGE_KEYS;

export default config;
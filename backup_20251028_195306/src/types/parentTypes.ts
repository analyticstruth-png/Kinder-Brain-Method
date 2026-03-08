// src/types/parentTypes.ts
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  lastLogin: string;
  role: "parent" | "educator" | "admin";
}

export interface Child {
  id: string;
  name: string;
  age: number;
  avatar: string;
  progress: number;
  parentId: string;
}

export interface Activity {
  id: string;
  title: string;
  description?: string;
  category?: string;
  ageRange?: string;
  isPremium: boolean;
}

export interface ChildActivity {
  id: string;
  childId: string;
  activityId: string;
  completed: boolean;
  score?: number;
  timeSpent?: number;
  completedAt?: string;
}

export interface Subscription {
  id: string;
  status: "active" | "canceled" | "past_due" | "incomplete";
  plan: string;
  price: number;
  interval: "month" | "year";
  currentPeriodEnd: string;
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  category: string;
  ageRange: string;
  duration: number;
  difficulty: string;
  isPremium: boolean;
}
export interface Game {
  id: string;
  name: string;
  description: string;
  icon: string;
  ageRange: string;
  skills: string[];
  isPremium: boolean;
}
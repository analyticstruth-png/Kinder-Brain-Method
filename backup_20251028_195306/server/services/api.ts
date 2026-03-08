// services/api.ts
const API_BASE_URL = 'http://localhost:3001/api';

export const apiService = {
  async getHealth() {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.json();
  },

  async getActivities() {
    const response = await fetch(`${API_BASE_URL}/activities`);
    if (!response.ok) throw new Error('Failed to fetch activities');
    return response.json();
  },

  async saveProgress(userId: string, activityId: string, score: number, timeSpent: number) {
    const response = await fetch(`${API_BASE_URL}/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId, activityId, score, timeSpent }),
    });
    if (!response.ok) throw new Error('Failed to save progress');
    return response.json();
  },

  async getUserProfile(userId: string) {
    const response = await fetch(`${API_BASE_URL}/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user profile');
    return response.json();
  }
};

export const handleApiError = (error: any) => {
  return {
    success: false,
    message: error.message || 'An unexpected error occurred'
  };
};
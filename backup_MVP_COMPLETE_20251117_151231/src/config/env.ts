export const env = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  stripePubKey: import.meta.env.VITE_STRIPE_PUB_KEY || '',
};
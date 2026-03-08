import express from 'express';
import subscriptionsRoutes from './routes/subscriptions';
import cors from 'cors';
import { authLimiter, apiLimiter, checkoutLimiter } from './middleware/rateLimit';
import { performanceMonitor } from './middleware/performance';
import dotenv from 'dotenv';
import Stripe from 'stripe';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Basic health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// AI endpoints
app.get('/api/ai/test', (req, res) => {
  res.json({ message: 'AI endpoint working' });
});

// Auth endpoints
app.get('/api/auth/test', (req, res) => {
  res.json({ message: 'Auth endpoint working' });
});

// Subscription endpoints  
app.get('/api/subscriptions/test', (req, res) => {
  res.json({ message: 'Subscriptions endpoint working' });
});

// Newsletter endpoints
app.get('/api/newsletter/test', (req, res) => {
  res.json({ message: 'Newsletter endpoint working' });
});

// Activities endpoints
app.get('/api/activities', (req, res) => {
  res.json([{ id: 1, name: 'Sample Activity' }]);
});

// User API
app.get('/api/user/:id', (req, res) => {
  res.json({ userId: req.params.id, message: 'User endpoint working' });
});

// Test API Key
app.get('/api/test-api-key', (req, res) => {
  res.json({ message: 'API key test working' });
});

// Admin endpoints
app.get('/api/admin/test', (req, res) => {
  res.json({ message: 'Admin endpoint working' });
});

// STRIPE CHECKOUT ENDPOINT - SIMPLE AND CLEAN
app.get('/api/create-checkout-session', async (req, res) => {
  try {
    const { priceId } = req.query;
    
    console.log('🔄 Creating Stripe checkout for price:', priceId);
    
    if (!priceId) {
      return res.status(400).json({ error: 'Price ID is required' });
    }

    // Initialize Stripe
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId as string,
          quantity: 1,
        },
      ],
      success_url: 'http://localhost:3000/payment-success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:3000/payment-cancel',
    });

    console.log('✅ Checkout session created:', session.id);
    res.redirect(303, session.url!);
  } catch (error) {
    console.error('❌ Stripe checkout error:', error);
    res.status(500).json({ 
      error: 'Failed to create checkout session',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Server startup
app.listen(3001, () => {
  console.log('=== SERVER STARTED SUCCESSFULLY ===');
  console.log('🚀 Server running on port 3001');
  console.log('📡 API available at http://localhost:3001/api');
  console.log('🤖 AI endpoints: http://localhost:3001/api/ai');
  console.log('🔐 Auth endpoints: http://localhost:3001/api/auth');
  console.log('💳 Subscription endpoints: http://localhost:3001/api/subscriptions');
  console.log('📧 Newsletter endpoints: http://localhost:3001/api/newsletter');
  console.log('🏥 Health check: http://localhost:3001/api/health');
  console.log('🎮 Activities: http://localhost:3001/api/activities');
  console.log('👤 User API: http://localhost:3001/api/user/123');
  console.log('🔑 Test API Key: http://localhost:3001/api/test-api-key');
  console.log('🗄️ Admin endpoints: http://localhost:3001/api/admin');
  console.log('💳 Stripe Checkout: http://localhost:3001/api/create-checkout-session');
  console.log('====================================');
});

app.use('/api/subscriptions', subscriptionsRoutes);



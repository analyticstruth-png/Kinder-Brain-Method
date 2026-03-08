// server/index.ts
import { OpenAI } from 'openai';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';

// CORRECT PATH - Load .env from the root directory
dotenv.config({ path: path.join(__dirname, '../.env') });

// Now import other modules
import pool, { prisma } from './config/database';
import postsRoutes from './routes/posts';
import aiRoutes from './routes/aiRoutes';
import authRoutes from './routes/auth';
import adminRoutes from './routes/adminRoutes';
import subscriptionRoutes from './routes/subscriptions';
import newsletterRoutes from './routes/newsletter';
import { authenticateToken, requireAdmin } from './middleware/auth';

// Debug environment variables
console.log('=== ENVIRONMENT DEBUG ===');
console.log('API Key loaded:', process.env.OPENAI_API_KEY ? 'YES' : 'NO');
if (process.env.OPENAI_API_KEY) {
  console.log('Key starts with:', process.env.OPENAI_API_KEY.substring(0, 8) + '...');
  console.log('Key length:', process.env.OPENAI_API_KEY.length);
}
console.log('DB Name:', process.env.DB_NAME || 'kinder_blog');
console.log('DB User:', process.env.DB_USER || 'postgres');
console.log('JWT Secret:', process.env.JWT_SECRET ? 'SET' : 'MISSING');
console.log('Stripe Key loaded:', process.env.STRIPE_SECRET_KEY ? 'YES' : 'NO');
console.log('=========================');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

// Database connection test middleware
app.use(async (req, res, next) => {
  try {
    // Test database connection on first request
    if (!(app as any).dbConnected) {
      // Test both PostgreSQL connections
      const client = await pool.connect();
      client.release();

      // Test Prisma connection
      await prisma.$queryRaw`SELECT 1`;

      (app as any).dbConnected = true;
      console.log('✅ PostgreSQL database connected successfully');
      console.log('✅ Prisma ORM connected successfully');
    }
    next();
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

// Routes - MOUNT ALL ROUTES PROPERLY
app.use('/api/posts', postsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/newsletter', newsletterRoutes);

console.log('✅ All routes loaded successfully');

// Health check with database status
app.get('/api/health', async (req, res) => {
  try {
    // Test both database connections
    const client = await pool.connect();
    client.release();

    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: 'OK',
      message: 'Server is running',
      database: 'Connected ✅',
      prisma: 'Connected ✅',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Server is running but database connection failed',
      database: 'Disconnected ❌',
      timestamp: new Date().toISOString(),
      error: (error as Error).message
    });
  }
});

// Test API Key endpoint
app.get('/api/test-api-key', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OPENAI_API_KEY not configured' });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    // Test with a simple completion
    const testCompletion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Say 'API key is working!'" }],
      max_tokens: 10
    });

    res.json({
      success: true,
      message: testCompletion.choices[0].message.content,
      apiKeyStatus: process.env.OPENAI_API_KEY ? "✅ Present" : "❌ Missing",
      keyPreview: process.env.OPENAI_API_KEY ?
        process.env.OPENAI_API_KEY.substring(0, 10) + '...' :
        'Not available'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
      apiKeyStatus: process.env.OPENAI_API_KEY ? "✅ Present" : "❌ Missing",
      keyPreview: process.env.OPENAI_API_KEY ?
        process.env.OPENAI_API_KEY.substring(0, 10) + '...' :
        'Not available'
    });
  }
});

// Root API endpoint
app.get('/api', (req, res) => {
  const endpoints: any = {
    posts: '/api/posts',
    ai: '/api/ai',
    auth: '/api/auth',
    admin: '/api/admin',
    subscriptions: '/api/subscriptions',
    newsletter: '/api/newsletter',
    health: '/api/health',
    testApiKey: '/api/test-api-key',
    activities: '/api/activities',
    user: '/api/user/:id',
    progress: '/api/progress'
  };

  res.json({
    message: 'Welcome to Kinder Brain Development API',
    version: '1.0.0',
    database: 'PostgreSQL ✅',
    prisma: '✅',
    endpoints: endpoints
  });
});

// Your existing activities routes
app.get('/api/activities', (req, res) => {
  const activities = [
    {
      id: 1,
      name: 'Memory Match',
      skill: 'executive function',
      description: 'Improve working memory with matching card games',
      duration: '10-15 minutes',
      difficulty: 'beginner'
    },
    {
      id: 2,
      name: 'Pattern Recognition',
      skill: 'visual-spatial',
      description: 'Identify and complete visual patterns',
      duration: '15-20 minutes',
      difficulty: 'intermediate'
    },
    {
      id: 3,
      name: 'Story Builder',
      skill: 'language',
      description: 'Create stories using sequential picture cards',
      duration: '20-25 minutes',
      difficulty: 'intermediate'
    },
    {
      id: 4,
      name: 'Number Counting',
      skill: 'math',
      description: 'Learn counting and basic arithmetic',
      duration: '10-15 minutes',
      difficulty: 'beginner'
    },
    {
      id: 5,
      name: 'Shape Tracing',
      skill: 'fine motor',
      description: 'Practice fine motor skills with shape tracing',
      duration: '15-20 minutes',
      difficulty: 'beginner'
    },
    {
      id: 6,
      name: 'Emotion Cards',
      skill: 'social-emotional',
      description: 'Identify and discuss different emotions',
      duration: '15-20 minutes',
      difficulty: 'intermediate'
    }
  ];
  res.json(activities);
});

// Progress tracking endpoint
app.post('/api/progress', async (req, res) => {
  try {
    const { userId, activityId, score, timeSpent } = req.body;

    console.log('Progress saved:', { userId, activityId, score, timeSpent, timestamp: new Date() });

    res.json({
      success: true,
      message: 'Progress saved successfully',
      data: { userId, activityId, score, timeSpent }
    });
  } catch (error) {
    console.error('Error saving progress:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save progress',
      message: (error as Error).message
    });
  }
});

// User profile endpoint
app.get('/api/user/:userId', (req, res) => {
  const { userId } = req.params;

  res.json({
    id: userId,
    name: 'Young Learner',
    age: 5,
    joinDate: '2023-10-15',
    totalActivities: 12,
    averageScore: 85
  });
});

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// Keep server running
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`🤖 AI endpoints: http://localhost:${PORT}/api/ai`);
  console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
  console.log(`💳 Subscription endpoints: http://localhost:${PORT}/api/subscriptions`);
  console.log(`📧 Newsletter endpoints: http://localhost:${PORT}/api/newsletter`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🎮 Activities: http://localhost:${PORT}/api/activities`);
  console.log(`👤 User API: http://localhost:${PORT}/api/user/123`);
  console.log(`🔑 Test API Key: http://localhost:${PORT}/api/test-api-key`);
  console.log(`🗄️ Database: PostgreSQL (${process.env.DB_NAME || 'kinder_blog'})`);
  console.log(`👨‍💼 Admin endpoints: http://localhost:${PORT}/api/admin`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server stopped.');
    pool.end();
    prisma.$disconnect();
    process.exit(0);
  });
});

export default app;
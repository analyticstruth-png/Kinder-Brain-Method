import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';

const router = express.Router();

// Authentication middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

// Free signup endpoint
router.post('/free-signup', async (req: any, res: any) => {
  try {
    const { email, name = email.split('@')[0] } = req.body;
    console.log('Free signup attempt for:', email);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      console.log('User already exists:', email);
      const token = jwt.sign(
        { userId: existingUser.id, email: existingUser.email },
        process.env.JWT_SECRET!,
        { expiresIn: '24h' }
      );

      return res.json({
        success: true,
        token,
        user: {
          id: existingUser.id,
          email: existingUser.email,
          name: existingUser.name,
          role: existingUser.role
        },
        message: 'Welcome back!'
      });
    }

    // Create new user with a temporary password hash
    const temporaryPassword = `temp-${Date.now()}-${Math.random().toString(36).substring(2)}`;
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);

    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        role: 'parent',
        passwordHash: passwordHash
      }
    });

    console.log('New user created:', newUser.email);

    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    );

    console.log('Free signup successful for:', newUser.email);

    res.json({
      success: true,
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      },
      message: 'Free account created successfully!'
    });

  } catch (error: any) {
    console.error('Free signup error:', error);
    res.status(500).json({ 
      error: 'Signup failed',
      details: error.message 
    });
  }
});

// Health check for auth routes
router.get('/health', (req: any, res: any) => {
  res.json({ 
    status: 'ok', 
    message: 'Auth service is healthy',
    endpoints: ['/free-signup', '/me', '/test', '/health']
  });
});

// Get current user information
router.get('/me', authenticateToken, async (req: any, res: any) => {
  try {
    const userId = req.user.userId;
    console.log('GET /api/auth/me - User ID:', userId);
    
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    if (!user) {
      console.log('User not found for ID:', userId);
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('User found:', user.email);
    res.json(user);
  } catch (error) {
    console.error('Error in /me endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Test endpoint
router.get('/test', (req: any, res: any) => {
  res.json({ message: 'Auth API is working!' });
});

export default router;

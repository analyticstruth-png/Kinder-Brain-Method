// server/routes/auth.ts - FIXED IMPORT
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/database'; // CORRECT PATH - same directory level

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-fallback-secret-key';

// Free signup (no password required) - FIXED FOR SCHEMA
router.post('/free-signup', async (req, res) => {
  try {
    const { email, name = email.split('@')[0] } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    console.log('Free signup attempt for:', email);

    // Check if user exists using Prisma - FIXED FIELD NAMES
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isVerified: true
      }
    });

    if (existingUser) {
      // User exists, log them in
      console.log('Existing user found:', existingUser.email);
      
      const token = jwt.sign(
        { userId: existingUser.id, email: existingUser.email },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      return res.json({
        user: {
          id: existingUser.id,
          email: existingUser.email,
          name: existingUser.name,
          role: existingUser.role || 'parent',
          subscriptionStatus: 'free', // Default for existing users
          isVerified: existingUser.isVerified || false
        },
        token
      });
    }

    // Create new user using Prisma - FIXED FOR SCHEMA
    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash: await bcrypt.hash('temporary-password-' + Date.now(), 12), // Required field
        role: 'parent',
        isVerified: true
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isVerified: true
      }
    });

    console.log('✅ New user created:', newUser.email);

    // Generate token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    const userResponse = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role || 'parent',
      subscriptionStatus: 'free',
      isVerified: newUser.isVerified || true
    };

    console.log('✅ Free signup successful for:', email);
    
    res.json({
      user: userResponse,
      token
    });
  } catch (error: any) {
    console.error('❌ Free signup error details:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// ... rest of your auth routes remain the same
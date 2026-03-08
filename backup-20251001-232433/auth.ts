// server/routes/auth.ts
import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomBytes } from 'crypto';
import Stripe from 'stripe';
import { prisma } from '../config/database';
import { sendWelcomeEmail } from '../services/emailService';

const router = express.Router();

// JWT secret - use environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16' as any,
});

// POST /api/auth/complete-registration - Complete user registration after payment
router.post('/complete-registration', async (req: Request, res: Response) => {
  try {
    const { sessionId, customerEmail, password } = req.body;

    console.log('🔐 Complete registration request:', { 
      sessionId: sessionId?.substring(0, 10) + '...', 
      customerEmail 
    });

    if (!sessionId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Session ID is required' 
      });
    }

    // Verify the Stripe checkout session
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['subscription', 'customer', 'line_items']
    });

    console.log('💳 Stripe session status:', session.status);

    if (!session || session.status !== 'complete') {
      return res.status(400).json({ 
        success: false, 
        message: 'Payment not completed. Please complete your purchase first.' 
      });
    }

    const customer = session.customer;
    const subscription = session.subscription;
    
    // Safe email extraction from Stripe customer
    let email = customerEmail;
    if (!email && customer && typeof customer === 'object' && 'email' in customer) {
      email = (customer as any).email;
    }

    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Could not determine customer email' 
      });
    }

    // Determine plan type from session metadata or line items
    let plan = 'parent'; // default
    let role = 'parent';
    
    if (session.metadata?.plan) {
      plan = session.metadata.plan;
      role = plan === 'teacher' ? 'teacher' : 'parent';
    } else if (session.line_items?.data[0]?.price?.product) {
      const product = await stripe.products.retrieve(session.line_items.data[0].price.product as string);
      plan = product.name?.toLowerCase() || 'parent';
      role = plan.includes('teacher') ? 'teacher' : 'parent';
    }

    console.log('📋 Detected plan:', { plan, role });

    // Check if user already exists
    let user = await prisma.user.findUnique({ 
      where: { email },
      include: { subscriptions: true }
    });

    let isNewUser = false;
    let requiresPassword = false;

    if (user) {
      console.log('🔄 Existing user found:', { 
        id: user.id, 
        hasPassword: !!user.passwordHash,
        role: user.role 
      });
      
      // If user exists and already has a password, just update their subscription
      if (user.passwordHash) {
        console.log('✅ Existing user with password - updating subscription');
        
        // Update user role and subscription
        user = await prisma.user.update({
          where: { email },
          data: { 
            role: role, // Update role based on purchased plan
            isVerified: true
          },
          include: { subscriptions: true }
        });
        
        requiresPassword = false;
      } else {
        // User exists but no password - they need to set one
        console.log('🔐 Existing user without password - requiring password setup');
        if (!password) {
          return res.status(400).json({ 
            success: false, 
            message: 'Password required to complete registration',
            requiresPassword: true
          });
        }
        
        user = await prisma.user.update({
          where: { email },
          data: { 
            passwordHash: await bcrypt.hash(password, 10),
            isVerified: true,
            role: role
          },
          include: { subscriptions: true }
        });
        
        requiresPassword = true;
      }
    } else {
      // New user - require password
      console.log('👤 Creating new user for:', email);
      
      if (!password) {
        return res.status(400).json({ 
          success: false, 
          message: 'Password required to complete registration',
          requiresPassword: true
        });
      }
      
      user = await prisma.user.create({
        data: {
          email,
          passwordHash: await bcrypt.hash(password, 10),
          name: email.split('@')[0],
          role: role,
          isVerified: true
        },
        include: { subscriptions: true }
      });
      
      isNewUser = true;
      requiresPassword = true;
    }

    // Create or update subscription
    if (subscription && typeof subscription === 'object') {
      const subscriptionData = subscription as any;
      const currentPeriodEnd = subscriptionData.current_period_end 
        ? new Date(subscriptionData.current_period_end * 1000)
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      const existingSubscription = await prisma.subscription.findFirst({
        where: { userId: user.id }
      });

      if (existingSubscription) {
        await prisma.subscription.update({
          where: { id: existingSubscription.id },
          data: {
            plan: plan,
            status: 'active',
            stripeId: subscription.id,
            currentPeriodEnd: currentPeriodEnd
          }
        });
        console.log('📝 Updated existing subscription:', existingSubscription.id);
      } else {
        await prisma.subscription.create({
          data: {
            userId: user.id,
            plan: plan,
            status: 'active',
            stripeId: subscription.id,
            currentPeriodEnd: currentPeriodEnd
          }
        });
        console.log('✅ Created new subscription for user:', user.id);
      }
    }

    // Generate auth token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      }, 
      JWT_SECRET, 
      { expiresIn: '7d' }
    );

    // Store session in database
    await prisma.session.create({
      data: {
        userId: user.id,
        sessionToken: token,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });

    // Send appropriate email
    if (isNewUser || requiresPassword) {
      sendWelcomeEmail(email, user.name || 'Parent').catch(error => {
        console.warn('Welcome email sending failed:', error);
      });
    }

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        type: 'premium_signup',
        userId: user.id,
        metadata: { 
          plan: plan, 
          source: 'post_payment',
          isNewUser: isNewUser,
          hadExistingAccount: !isNewUser,
          requiredPassword: requiresPassword
        }
      }
    });

    console.log('🎉 Registration completed successfully for:', {
      email: user.email,
      isNewUser,
      requiresPassword,
      hadPassword: !!user.passwordHash
    });

    res.json({
      success: true,
      message: isNewUser ? 'Registration completed successfully' : 'Payment processed successfully',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        hasPassword: !!user.passwordHash,
        subscription: {
          plan: plan,
          status: 'active'
        }
      },
      isNewUser,
      requiresPassword
    });

  } catch (error: any) {
    console.error('❌ Complete registration error:', error);
    
    if (error.type === 'StripeInvalidRequestError') {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid payment session. Please contact support.' 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error during registration' 
    });
  }
});

// Verify token endpoint
router.get('/verify', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Get user details from database using Prisma
    const user = await prisma.user.findUnique({
      where: { 
        id: typeof decoded.userId === 'number' ? decoded.userId.toString() : decoded.userId 
      },
      select: { id: true, email: true, name: true, role: true }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ error: 'Invalid or expired token' });
  }
});

// Free signup endpoint (for email capture without password)
router.post('/free-signup', async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    
    // Validate input
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    
    // Check if user exists using Prisma
    const existingUser = await prisma.user.findUnique({ 
      where: { email },
      include: {
        subscriptions: true
      }
    });
    
    if (existingUser) {
      // Check if user has a password set
      const hasPassword = !!existingUser.passwordHash;
      
      if (hasPassword) {
        // User exists with password - they should use regular login
        return res.status(400).json({ 
          error: 'An account already exists with this email. Please use the login page.',
          requiresPassword: true
        });
      } else {
        // User exists without password - generate session token
        const sessionToken = jwt.sign(
          { 
            userId: existingUser.id, 
            email: existingUser.email,
            role: existingUser.role
          },
          JWT_SECRET,
          { expiresIn: '30d' }
        );
        
        await prisma.session.create({
          data: {
            userId: existingUser.id,
            sessionToken,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          }
        });

        return res.json({ 
          message: 'Welcome back! Redirecting to your games...',
          sessionToken,
          user: {
            id: existingUser.id,
            email: existingUser.email,
            name: existingUser.name,
            hasPassword: false
          }
        });
      }
    }
    
    // Generate a random password for free signup users
    const randomPassword = Math.random().toString(36).slice(-8);
    const passwordHash = await bcrypt.hash(randomPassword, 10);
    
    // Create user with Prisma
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name: name || 'Parent User',
        isVerified: true,
        role: 'parent'
      },
      select: { id: true, email: true, name: true, role: true }
    });
    
    // Create free subscription
    await prisma.subscription.create({
      data: {
        userId: user.id,
        plan: 'free',
        status: 'active'
      }
    });

    // Generate session token
    const sessionToken = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '30d' }
    );
    
    await prisma.session.create({
      data: {
        userId: user.id,
        sessionToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    // Send welcome email with checklist (async - don't await)
    sendWelcomeEmail(email, name || 'Parent').catch(error => {
      console.warn('Email sending failed (non-critical):', error);
    });

    // Record checklist download if lead magnet exists
    try {
      const checklist = await prisma.leadMagnet.findFirst({
        where: { title: 'Age Milestone Checklist' }
      });
      
      if (checklist) {
        await prisma.userLeadMagnet.create({
          data: {
            userId: user.id,
            leadMagnetId: checklist.id,
            downloaded: true,
            downloadedAt: new Date()
          }
        });
      }
    } catch (leadMagnetError) {
      console.warn('Lead magnet tracking failed (non-critical):', leadMagnetError);
    }

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        type: 'free_signup',
        userId: user.id,
        metadata: { plan: 'free', source: 'email_capture' }
      }
    });

    res.status(201).json({ 
      message: 'Free account created successfully! Check your email for the Age Milestone Checklist.',
      sessionToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        hasPassword: false
      }
    });
  } catch (error) {
    console.error('Free signup error:', error);
    res.status(500).json({ error: 'Free signup failed. Please try again.' });
  }
});

// Register endpoint
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    
    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }
    
    // Check if user exists using Prisma
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    
    // Generate verification token
    const verificationToken = randomBytes(32).toString('hex');
    
    // Create user with Prisma
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        verificationToken,
        isVerified: false,
        role: 'parent' // Default role
      },
      select: { id: true, email: true, name: true, role: true }
    });
    
    // Create free subscription
    await prisma.subscription.create({
      data: {
        userId: user.id,
        plan: 'free',
        status: 'active'
      }
    });

    // Send welcome email with checklist (async - don't await)
    sendWelcomeEmail(email, name).catch(error => {
      console.warn('Email sending failed (non-critical):', error);
    });

    // Record checklist download if lead magnet exists
    try {
      const checklist = await prisma.leadMagnet.findFirst({
        where: { title: 'Age Milestone Checklist' }
      });
      
      if (checklist) {
        await prisma.userLeadMagnet.create({
          data: {
            userId: user.id,
            leadMagnetId: checklist.id,
            downloaded: true,
            downloadedAt: new Date()
          }
        });
      }
    } catch (leadMagnetError) {
      console.warn('Lead magnet tracking failed (non-critical):', leadMagnetError);
    }

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        type: 'signup',
        userId: user.id,
        metadata: { plan: 'free', source: 'landing_page' }
      }
    });

    // Generate JWT token for immediate login
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({ 
      message: 'User registered successfully. Welcome email sent!',
      token,
      user
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login endpoint
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Find user using Prisma
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, name: true, passwordHash: true, role: true }
    });

    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    // Store session in database (optional)
    try {
      await prisma.session.create({
        data: {
          userId: user.id,
          sessionToken: token,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });
    } catch (sessionError) {
      console.warn('Session storage failed:', sessionError);
      // Continue without session storage - this is optional
    }
    
    // Remove passwordHash from response
    const { passwordHash: _, ...userWithoutPassword } = user;
    
    res.json({
      token,
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Admin login endpoint (no database validation required)
router.post('/admin-login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // Get admin credentials from environment variables with defaults
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@kinderbrain.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign(
        { 
          email: ADMIN_EMAIL,
          role: 'ADMIN',
          isAdmin: true
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      res.json({
        success: true,
        token,
        user: { 
          email: ADMIN_EMAIL, 
          name: 'System Administrator', 
          role: 'ADMIN' 
        }
      });
    } else {
      res.status(401).json({ 
        success: false,
        error: 'Invalid admin credentials' 
      });
    }
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Login failed' 
    });
  }
});

// Logout endpoint (optional)
router.post('/logout', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (token) {
      // Remove session from database
      await prisma.session.deleteMany({
        where: { sessionToken: token }
      });
    }
    
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  }
});

// Get current user profile
router.get('/profile', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { 
        id: true, 
        email: true, 
        name: true, 
        role: true,
        subscriptions: {
          select: { plan: true, status: true, currentPeriodEnd: true }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Get user progress and activities
router.get('/progress', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Get user activities with progress
    const userActivities = await prisma.userActivity.findMany({
      where: { userId: decoded.userId },
      include: {
        activity: {
          select: { title: true, category: true, ageRange: true }
        }
      }
    });

    const completedCount = userActivities.filter(a => a.completed).length;
    const totalTime = userActivities.reduce((total, a) => total + (a.timeSpent || 0), 0);
    
    // Calculate average score only for completed activities
    const completedActivities = userActivities.filter(a => a.completed && a.score);
    const averageScore = completedActivities.length > 0 
      ? completedActivities.reduce((total, a) => total + (a.score || 0), 0) / completedActivities.length 
      : 0;

    res.json({
      activitiesCompleted: completedCount,
      achievements: userActivities.filter(a => a.score && a.score >= 90).length, // 90+ scores as achievements
      learningTime: Math.round(totalTime / 60), // Convert seconds to minutes
      recentActivities: userActivities
        .sort((a, b) => new Date(b.lastPlayed).getTime() - new Date(a.lastPlayed).getTime())
        .slice(0, 5)
        .map(activity => ({
          activity: activity.activity.title,
          score: activity.score,
          timestamp: activity.lastPlayed
        }))
    });
  } catch (error) {
    console.error('Progress fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

export default router;
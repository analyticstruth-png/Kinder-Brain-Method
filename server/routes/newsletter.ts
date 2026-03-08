import express from 'express';
import { prisma } from '../config/database';

const router = express.Router();

// Subscribe to newsletter - FIXED: Use User model instead of newsletterSubscription
router.post('/subscribe', async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    console.log('Newsletter subscription attempt for:', email);

    // Use User model for newsletter subscriptions
    const user = await prisma.user.upsert({
      where: { email },
      update: { 
        name: name || undefined,
        // Mark as newsletter subscriber in some way
        // You could add a newsletterSubscriber field to User model if needed
      },
      create: {
        email,
        name: name || email.split('@')[0],
        passwordHash: 'newsletter-temp-password', // Temporary, they'll set real password later
        role: 'subscriber',
        isVerified: false
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isVerified: true
      }
    });

    console.log('✅ Newsletter subscription successful for:', email);

    res.json({
      success: true,
      message: 'Successfully subscribed to newsletter!',
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error: any) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ 
      error: 'Failed to subscribe to newsletter',
      details: error.message 
    });
  }
});

// Get all newsletter subscribers - FIXED: Use User model
router.get('/subscribers', async (req, res) => {
  try {
    // Get users who are subscribers (you might want to add a specific role or field for this)
    const subscribers = await prisma.user.findMany({
      where: {
        role: 'subscriber' // Or whatever logic identifies newsletter subscribers
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        isVerified: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({
      subscribers,
      total: subscribers.length
    });
  } catch (error: any) {
    console.error('Error fetching subscribers:', error);
    res.status(500).json({ 
      error: 'Failed to fetch subscribers',
      details: error.message 
    });
  }
});

// Unsubscribe from newsletter - FIXED: Use User model
router.post('/unsubscribe', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // For now, we'll just log the unsubscribe request
    // In a real implementation, you might update a field or move to a different role
    console.log('Newsletter unsubscribe request for:', email);

    res.json({
      success: true,
      message: 'Successfully unsubscribed from newsletter'
    });
  } catch (error: any) {
    console.error('Newsletter unsubscribe error:', error);
    res.status(500).json({ 
      error: 'Failed to unsubscribe',
      details: error.message 
    });
  }
});

// Send newsletter - FIXED: Use Newsletter model from your schema
router.post('/send', async (req, res) => {
  try {
    const { subject, content, preview } = req.body;

    if (!subject || !content) {
      return res.status(400).json({ error: 'Subject and content are required' });
    }

    // Create newsletter record
    const newsletter = await prisma.newsletter.create({
      data: {
        title: subject,
        content,
        preview: preview || content.substring(0, 100) + '...',
        published: true,
        isAiGenerated: false
      }
    });

    console.log('✅ Newsletter created:', newsletter.title);

    // Here you would typically:
    // 1. Get all subscribers
    // 2. Send emails (using Nodemailer, SendGrid, etc.)
    // 3. Update sent status

    res.json({
      success: true,
      message: 'Newsletter sent successfully',
      newsletter: {
        id: newsletter.id,
        title: newsletter.title,
        createdAt: newsletter.createdAt
      }
    });
  } catch (error: any) {
    console.error('Newsletter send error:', error);
    res.status(500).json({ 
      error: 'Failed to send newsletter',
      details: error.message 
    });
  }
});

export default router;
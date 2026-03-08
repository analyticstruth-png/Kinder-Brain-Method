import express from 'express';
import Stripe from 'stripe';
import { prisma } from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Initialize Stripe with proper error handling
let stripe: Stripe;
try {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
    apiVersion: '2023-10-16' as any,
  });
} catch (error) {
  console.error('Failed to initialize Stripe:', error);
  // Will use mock mode if Stripe fails to initialize
}

// Get current subscription
router.get('/', authenticateToken, async (req: any, res) => {
  try {
    const userId = req.user.id;
    
    // Changed from findFirst to findMany for multiple subscriptions
    const subscriptions = await prisma.subscription.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(subscriptions);
  } catch (error) {
    console.error('Error fetching subscription:', error);
    res.status(500).json({ error: 'Failed to fetch subscription' });
  }
});

// Create checkout session (for authenticated users)
router.post('/create-checkout-session', authenticateToken, async (req: any, res) => {
  try {
    const userId = req.user.id;
    const { plan } = req.body;

    // Validate plan types including AI Pro
    if (!['parent', 'teacher', 'ai-pro'].includes(plan)) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    // For development without Stripe or invalid keys, simulate success
    if (!process.env.STRIPE_SECRET_KEY || 
        !stripe || 
        process.env.STRIPE_SECRET_KEY.includes('test') ||
        process.env.STRIPE_SECRET_KEY === 'sk_test_mock_key') {
      return res.json({ 
        id: 'mock_session_' + Math.random().toString(36).substring(7), 
        url: `${process.env.FRONTEND_URL}/dashboard?success=true&mock=true&plan=${plan}`,
        mock: true,
        message: 'Stripe not configured - simulating success for development' 
      });
    }

    // Determine the correct price ID based on plan
    let priceId: string;
    let metadata: any = {
      userId: userId,
      plan: plan
    };

    if (plan === 'parent') {
      priceId = process.env.STRIPE_PARENT_PRICE_ID!;
    } else if (plan === 'teacher') {
      priceId = process.env.STRIPE_TEACHER_PRICE_ID!;
    } else if (plan === 'ai-pro') {
      priceId = process.env.STRIPE_AI_PRO_PRICE_ID!;
      // Add metadata to identify as add-on
      metadata.isAddOn = 'true';
      
      // Get user's current subscription to track which plan it's added to
      const userSubscriptions = await prisma.subscription.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      });
      
      metadata.basePlan = userSubscriptions[0]?.plan || 'none';
    } else {
      return res.status(400).json({ error: 'Invalid plan type' });
    }

    // Validate price ID exists
    if (!priceId) {
      return res.status(400).json({ error: 'Price ID not configured for this plan' });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}&customer_email=${encodeURIComponent(customerEmail)}&plan=${plan}`,
      cancel_url: `${process.env.FRONTEND_URL}/program-pricing?canceled=true`,
      client_reference_id: userId,
      metadata: metadata
    });

    res.json({ 
      id: session.id,
      url: session.url  
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Guest checkout session (no authentication required)
router.post('/guest-checkout', async (req: any, res) => {
  try {
    const { plan, customerEmail } = req.body;

    // Validate plan types including AI Pro
    if (!['parent', 'teacher', 'ai-pro'].includes(plan)) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    // For development without Stripe or invalid keys, simulate success
    if (!process.env.STRIPE_SECRET_KEY || 
        !stripe || 
        process.env.STRIPE_SECRET_KEY.includes('test') ||
        process.env.STRIPE_SECRET_KEY === 'sk_test_mock_key') {
      return res.json({ 
        id: 'mock_session_' + Math.random().toString(36).substring(7), 
        url: `${process.env.FRONTEND_URL}/app/dashboard?setup=password&success=true&mock=true&plan=${plan}`,
        mock: true,
        message: 'Stripe not configured - simulating success for development' 
      });
    }

    // Determine the correct price ID based on plan
    let priceId: string;
    let metadata: any = {
      plan: plan,
      guestCheckout: 'true'
    };

    if (plan === 'parent') {
      priceId = process.env.STRIPE_PARENT_PRICE_ID!;
    } else if (plan === 'teacher') {
      priceId = process.env.STRIPE_TEACHER_PRICE_ID!;
    } else if (plan === 'ai-pro') {
      priceId = process.env.STRIPE_AI_PRO_PRICE_ID!;
      // Add metadata to identify as add-on
      metadata.isAddOn = 'true';
      metadata.basePlan = 'guest';
    } else {
      return res.status(400).json({ error: 'Invalid plan type' });
    }

    // Validate price ID exists
    if (!priceId) {
      return res.status(400).json({ error: 'Price ID not configured for this plan' });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      customer_email: customerEmail,
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}&customer_email=${encodeURIComponent(customerEmail)}&plan=${plan}`,
      cancel_url: `${process.env.FRONTEND_URL}?canceled=true`,
      metadata: metadata
    });

    res.json({ 
      id: session.id,
      url: session.url  
    });
  } catch (error) {
    console.error('Error creating guest checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Webhook handler
router.post('/webhook', express.raw({type: 'application/json'}), async (req, res) => {
  // DEVELOPMENT MODE: If no webhook secret configured, use mock processing
  if (!process.env.STRIPE_WEBHOOK_SECRET || process.env.STRIPE_WEBHOOK_SECRET === 'whsec_your_webhook_secret_here') {
    console.log('🔧 Development mode: Processing mock webhook');
    
    try {
      const event = req.body;  // ← req.body is already parsed!
      let session;
      let userId;
      let plan;
      let isAddOn = false;
      let basePlan = 'none';
      let isGuestCheckout = false;

      // Handle different event types
      if (event.type === 'checkout.session.completed') {
        session = event.data.object;
        userId = session.metadata?.userId;
        plan = session.metadata?.plan;
        isAddOn = session.metadata?.isAddOn === 'true';
        basePlan = session.metadata?.basePlan || 'none';
        isGuestCheckout = session.metadata?.guestCheckout === 'true';
      }

      // For guest checkout, we can't create a subscription without a user ID
      if (isGuestCheckout) {
        console.log(`ℹ️ Guest checkout completed: Plan ${plan}, Email: ${session.customer_email}`);
        
        // Track analytics for guest checkout
        await prisma.analyticsEvent.create({
          data: {
            type: 'guest_checkout_completed',
            userId: null,
            metadata: { 
              plan, 
              isAddOn,
              basePlan,
              customerEmail: session.customer_email,
              guestCheckout: true,
              mock: true,
              eventType: event.type,
              sessionId: session?.id || null
            }
          }
        });

        console.log(`✅ Guest checkout completed: Plan ${plan}, Email: ${session.customer_email}`);
        return res.json({ received: true, mock: true, message: 'Development guest checkout processed' });
      }

      if (userId && plan) {
        // For add-ons, we need to handle them differently
        if (isAddOn && plan === 'ai-pro') {
          // Create or update AI Pro add-on subscription
          await prisma.subscription.upsert({
            where: { 
              userId_plan: {
                userId,
                plan: 'ai-pro'
              }
            },
            update: {
              status: 'active',
              stripeId: session.subscription as string || 'mock_sub_' + Math.random().toString(36).substring(7),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              metadata: {
                isAddOn: true,
                basePlan: basePlan
              }
            },
            create: {
              userId,
              plan: 'ai-pro',
              status: 'active',
              stripeId: session.subscription as string || 'mock_sub_' + Math.random().toString(36).substring(7),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              metadata: {
                isAddOn: true,
                basePlan: basePlan
              }
            }
          });
        } else {
          // Regular subscription - FIXED: Use composite key
          await prisma.subscription.upsert({
            where: { 
              userId_plan: {
                userId,
                plan: plan
              }
            },
            update: {
              status: 'active',
              stripeId: session.subscription as string || 'mock_sub_' + Math.random().toString(36).substring(7),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              metadata: {
                isAddOn: false
              }
            },
            create: {
              userId,
              plan,
              status: 'active',
              stripeId: session.subscription as string || 'mock_sub_' + Math.random().toString(36).substring(7),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
              metadata: {
                isAddOn: false
              }
            }
          });
        }

        // Track analytics with JSON-serializable data only
        await prisma.analyticsEvent.create({
          data: {
            type: 'subscription_created',
            userId,
            metadata: { 
              plan, 
              isAddOn,
              basePlan,
              mock: true, 
              eventType: event.type,
              sessionId: session?.id || null
            }
          }
        });

        console.log(`✅ Mock subscription created: User ${userId}, Plan ${plan}, AddOn: ${isAddOn}`);
      }

      return res.json({ received: true, mock: true, message: 'Development webhook processed' });
    } catch (error) {
      console.error('Mock webhook error:', error);
      return res.status(500).json({ error: 'Mock webhook processing failed' });
    }
  }

  // PRODUCTION MODE: Real webhook verification
  const sig = req.headers['stripe-signature']!;
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        const userId = session.metadata!.userId;
        const plan = session.metadata!.plan;
        const isAddOn = session.metadata!.isAddOn === 'true';
        const basePlan = session.metadata!.basePlan || 'none';
        const isGuestCheckout = session.metadata!.guestCheckout === 'true';

        // Handle guest checkout - no user ID available
        if (isGuestCheckout) {
          console.log(`ℹ️ Guest checkout completed: Plan ${plan}, Email: ${session.customer_email}`);
          
          // Track analytics for guest checkout
          await prisma.analyticsEvent.create({
            data: {
              type: 'guest_checkout_completed',
              userId: null,
              metadata: { 
                plan, 
                isAddOn,
                basePlan,
                customerEmail: session.customer_email,
                guestCheckout: true,
                stripeSubscriptionId: typeof session.subscription === 'string' ? session.subscription : (session.subscription as any)?.id,
                sessionId: session.id,
                customerId: typeof session.customer === 'string' ? session.customer : null,
                eventType: 'checkout.session.completed'
              }
            }
          });
          
          console.log(`✅ Guest checkout completed: Plan ${plan}, Email: ${session.customer_email}`);
          break;
        }

        // Validate required fields for authenticated checkout
        if (!userId || !plan) {
          console.error('Missing metadata in webhook:', session.metadata);
          return res.status(400).json({ error: 'Missing required metadata' });
        }

        // Extract subscription ID safely
        const subscriptionId = typeof session.subscription === 'string' 
          ? session.subscription 
          : (session.subscription as any)?.id || null;

        // For add-ons, we need to handle them differently
        if (isAddOn && plan === 'ai-pro') {
          // Create or update AI Pro add-on subscription
          await prisma.subscription.upsert({
            where: { 
              userId_plan: {
                userId,
                plan: 'ai-pro'
              }
            },
            update: {
              status: 'active',
              stripeId: subscriptionId,
              currentPeriodEnd: new Date((session.subscription as any).current_period_end * 1000),
              metadata: {
                isAddOn: true,
                basePlan: basePlan
              }
            },
            create: {
              userId,
              plan: 'ai-pro',
              status: 'active',
              stripeId: subscriptionId,
              currentPeriodEnd: new Date((session.subscription as any).current_period_end * 1000),
              metadata: {
                isAddOn: true,
                basePlan: basePlan
              }
            }
          });
        } else {
          // Regular subscription - FIXED: Use composite key
          await prisma.subscription.upsert({
            where: { 
              userId_plan: {
                userId,
                plan: plan
              }
            },
            update: {
              status: 'active',
              stripeId: subscriptionId,
              currentPeriodEnd: new Date((session.subscription as any).current_period_end * 1000),
              metadata: {
                isAddOn: false
              }
            },
            create: {
              userId,
              plan,
              status: 'active',
              stripeId: subscriptionId,
              currentPeriodEnd: new Date((session.subscription as any).current_period_end * 1000),
              metadata: {
                isAddOn: false
              }
            }
          });
        }

        // FIXED: Store only simple JSON-serializable values
        await prisma.analyticsEvent.create({
          data: {
            type: 'subscription_created',
            userId,
            metadata: { 
              plan, 
              isAddOn,
              basePlan,
              stripeSubscriptionId: subscriptionId,
              sessionId: session.id,
              customerId: typeof session.customer === 'string' ? session.customer : null,
              eventType: 'checkout.session.completed'
            }
          }
        });
        break;

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        const subscription = event.data.object;
        
        await prisma.subscription.updateMany({
          where: { stripeId: subscription.id },
          data: {
            status: subscription.status,
            currentPeriodEnd: new Date((subscription as any).current_period_end * 1000)
          }
        });

        // Store simple analytics data for subscription events
        await prisma.analyticsEvent.create({
          data: {
            type: event.type,
            userId: subscription.metadata?.userId || null,
            metadata: {
              subscriptionId: subscription.id,
              status: subscription.status,
              eventType: event.type,
              currentPeriodEnd: (subscription as any).current_period_end
            }
          }
        });
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Error handling webhook:', error);
    res.status(500).json({ error: 'Webhook handler failed' });
  }
});

// Mock subscription upgrade for development
router.post('/mock-upgrade', authenticateToken, async (req: any, res) => {
  try {
    const userId = req.user.id;
    const { plan } = req.body;

    if (!['parent', 'teacher', 'ai-pro'].includes(plan)) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    // For AI Pro, handle as add-on
    if (plan === 'ai-pro') {
      const userSubscriptions = await prisma.subscription.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      });
      
      const basePlan = userSubscriptions[0]?.plan || 'none';
      
      const subscription = await prisma.subscription.upsert({
        where: { 
          userId_plan: {
            userId,
            plan: 'ai-pro'
          }
        },
        update: {
          status: 'active',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: true,
            basePlan: basePlan
          }
        },
        create: {
          userId,
          plan: 'ai-pro',
          status: 'active',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: true,
            basePlan: basePlan
          }
        }
      });

      await prisma.analyticsEvent.create({
        data: {
          type: 'subscription_created',
          userId,
          metadata: { 
            plan, 
            isAddOn: true,
            basePlan: basePlan,
            mock: true,
            timestamp: new Date().toISOString()
          }
        }
      });

      return res.json({ success: true, subscription });
    }

    // Regular subscription - FIXED: Use composite key
    const subscription = await prisma.subscription.upsert({
      where: { 
        userId_plan: {
          userId,
          plan: plan
        }
      },
      update: {
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        metadata: {
          isAddOn: false
        }
      },
      create: {
        userId,
        plan,
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        metadata: {
          isAddOn: false
        }
      }
    });

    await prisma.analyticsEvent.create({
      data: {
        type: 'subscription_created',
        userId,
        metadata: { 
          plan, 
          isAddOn: false,
          mock: true,
          timestamp: new Date().toISOString()
        }
      }
    });

    res.json({ success: true, subscription });
  } catch (error) {
    console.error('Error with mock upgrade:', error);
    res.status(500).json({ error: 'Failed to upgrade subscription' });
  }
});

// Test endpoint to simulate webhook calls during development
router.post('/test-webhook', authenticateToken, async (req: any, res) => {
  try {
    const { eventType, plan, isAddOn, basePlan } = req.body;
    const userId = req.user.id;

    // Simulate webhook event
    const mockEvent = {
      type: eventType || 'checkout.session.completed',
      data: {
        object: {
          id: 'mock_' + Math.random().toString(36).substring(7),
          subscription: 'sub_mock_' + Math.random().toString(36).substring(7),
          metadata: { 
            userId, 
            plan: plan || 'parent',
            isAddOn: isAddOn ? 'true' : 'false',
            basePlan: basePlan || 'none'
          },
          customer: 'cus_mock_' + Math.random().toString(36).substring(7)
        }
      }
    };

    const metadata = mockEvent.data.object.metadata;
    
    // For add-ons, handle differently
    if (metadata.isAddOn === 'true' && metadata.plan === 'ai-pro') {
      await prisma.subscription.upsert({
        where: { 
          userId_plan: {
            userId,
            plan: 'ai-pro'
          }
        },
        update: {
          status: 'active',
          stripeId: 'mock_stripe_id',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: true,
            basePlan: metadata.basePlan
          }
        },
        create: {
          userId,
          plan: 'ai-pro',
          status: 'active',
          stripeId: 'mock_stripe_id',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: true,
            basePlan: metadata.basePlan
          }
        }
      });
    } else {
      // Process the mock event for regular subscription - FIXED: Use composite key
      await prisma.subscription.upsert({
        where: { 
          userId_plan: {
            userId,
            plan: metadata.plan
          }
        },
        update: {
          status: 'active',
          stripeId: 'mock_stripe_id',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: false
          }
        },
        create: {
          userId,
          plan: metadata.plan,
          status: 'active',
          stripeId: 'mock_stripe_id',
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          metadata: {
            isAddOn: false
          }
        }
      });
    }

    res.json({ 
      success: true, 
      message: 'Mock webhook processed successfully',
      subscriptions: await prisma.subscription.findMany({ where: { userId } })
    });
  } catch (error) {
    console.error('Test webhook error:', error);
    res.status(500).json({ error: 'Test webhook failed' });
  }
});

export default router;
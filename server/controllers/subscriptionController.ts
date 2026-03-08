// server/controllers/subscriptionController.ts
import { Request, Response } from 'express';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export const createGuestCheckout = async (req: Request, res: Response) => {
  try {
    const { plan } = req.body;
    
    if (!plan) {
      return res.status(400).json({ error: 'Plan is required' });
    }

    // Determine price based on plan
    let priceId;
    switch (plan) {
      case 'parent':
        priceId = process.env.STRIPE_PARENT_PRICE_ID;
        break;
      default:
        return res.status(400).json({ error: 'Invalid plan' });
    }

    if (!priceId) {
      return res.status(500).json({ error: 'Price not configured' });
    }

    // Create checkout session for guest
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/paid-dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing?canceled=true`,
      // For guest users, we don't have customer email yet
      allow_promotion_codes: true,
    });

    res.json({ id: session.id, url: session.url });
  } catch (error: any) {
    console.error('Guest checkout error:', error);
    res.status(500).json({ error: error.message });
  }
};

export const createCheckoutSession = async (req: Request, res: Response) => {
  try {
    const { plan } = req.body;
    const userId = (req as any).user?.id; // From auth middleware

    if (!plan) {
      return res.status(400).json({ error: 'Plan is required' });
    }

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    // Determine price based on plan
    let priceId;
    switch (plan) {
      case 'parent':
        priceId = process.env.STRIPE_PARENT_PRICE_ID;
        break;
      default:
        return res.status(400).json({ error: 'Invalid plan' });
    }

    if (!priceId) {
      return res.status(500).json({ error: 'Price not configured' });
    }

    // For authenticated users, we can associate with customer
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/paid-dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing?canceled=true`,
      client_reference_id: userId,
      allow_promotion_codes: true,
    });

    res.json({ id: session.id, url: session.url });
  } catch (error: any) {
    console.error('Checkout session error:', error);
    res.status(500).json({ error: error.message });
  }
};

export const handleWebhook = async (req: Request, res: Response) => {
  // Webhook handling logic here
  res.json({ received: true });
};

export const getSubscriptions = async (req: Request, res: Response) => {
  // Get user subscriptions logic here
  res.json([]);
};

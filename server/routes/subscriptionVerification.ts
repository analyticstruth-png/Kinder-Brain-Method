// server/routes/subscriptionVerification.ts
// PRODUCTION-READY VERIFICATION ROUTES

import express from 'express';
import SubscriptionService from '../services/SubscriptionService';

const router = express.Router();

/**
 * POST /api/subscription/verify-email
 * Production-ready subscription verification
 */
router.post('/verify-email', async (req, res) => {
    try {
        const { email } = req.body;
        
        // Input validation
        if (!email || typeof email !== 'string' || !email.includes('@')) {
            return res.status(400).json({
                valid: false,
                error: 'Valid email is required',
                code: 'INVALID_EMAIL'
            });
        }

        console.log(`📧 [API] Subscription verification request for: ${email}`);
        
        const verification = await SubscriptionService.verifySubscriptionByEmail(email);
        
        // Log the result for monitoring
        if (verification.valid) {
            console.log(`✅ [API] Verification SUCCESS for: ${email}`);
        } else {
            console.log(`❌ [API] Verification FAILED for: ${email} - ${verification.error}`);
        }
        
        res.json(verification);
        
    } catch (error) {
        console.error('💥 [API] Subscription verification error:', error);
        res.status(500).json({
            valid: false,
            error: 'Internal server error',
            code: 'SERVER_ERROR',
            details: 'Please try again later'
        });
    }
});

/**
 * POST /api/subscription/quick-verify
 * Optimized for login flow
 */
router.post('/quick-verify', async (req, res) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.status(400).json({
                valid: false,
                error: 'Email is required',
                code: 'MISSING_EMAIL'
            });
        }

        const verification = await SubscriptionService.quickVerify(email);
        res.json(verification);
        
    } catch (error) {
        console.error('Quick verification error:', error);
        res.status(500).json({
            valid: false,
            error: 'Internal server error',
            code: 'SERVER_ERROR'
        });
    }
});

/**
 * GET /api/subscription/health
 * Health check endpoint
 */
router.get('/health', async (req, res) => {
    try {
        // Test database connection
        await SubscriptionService.quickVerify('test@test.com');
        
        res.json({
            status: 'healthy',
            service: 'subscription-verification',
            timestamp: new Date().toISOString(),
            database: 'connected'
        });
    } catch (error) {
        res.status(503).json({
            status: 'unhealthy',
            service: 'subscription-verification',
            error: 'Database connection failed',
            timestamp: new Date().toISOString()
        });
    }
});

export default router;

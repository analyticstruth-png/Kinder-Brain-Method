// server/routes/diagnostic.ts
// DIAGNOSTIC ENDPOINTS

import express from 'express';

const router = express.Router();

/**
 * GET /api/diagnostic/status
 * Check server status and routes
 */
router.get('/status', (req, res) => {
    res.json({
        server: 'running',
        timestamp: new Date().toISOString(),
        endpoints: {
            auth: '/api/auth/authenticate',
            subscription: '/api/subscription/verify-email',
            health: '/api/subscription/health',
            diagnostic: '/api/diagnostic/status'
        },
        status: 'operational'
    });
});

/**
 * GET /api/diagnostic/test-auth
 * Test authentication with hardcoded response
 */
router.post('/test-auth', (req, res) => {
    res.json({
        success: true,
        message: 'Auth endpoint is working',
        testUser: {
            email: 'analyticstruth@gmail.com',
            status: 'active'
        }
    });
});

/**
 * GET /api/diagnostic/test-subscription
 * Test subscription verification
 */
router.post('/test-subscription', (req, res) => {
    res.json({
        valid: true,
        status: 'active',
        plan: 'family',
        message: 'Subscription endpoint is working'
    });
});

export default router;

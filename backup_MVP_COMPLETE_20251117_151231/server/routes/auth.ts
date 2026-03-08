// server/routes/auth.ts - FIXED VERSION
import express from 'express';
import AuthService from '../services/AuthService';

const router = express.Router();

/**
 * POST /api/auth/authenticate
 * Production-ready authentication
 */
router.post('/authenticate', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Input validation
        if (!email || typeof email !== 'string' || !email.includes('@')) {
            return res.status(400).json({
                success: false,
                error: 'Valid email is required',
                code: 'INVALID_EMAIL'
            });
        }

        if (!password || typeof password !== 'string') {
            return res.status(400).json({
                success: false,
                error: 'Password is required',
                code: 'INVALID_PASSWORD'
            });
        }

        console.log(`🔐 [Auth API] Authentication request for: ${email}`);
        
        const authResult = await AuthService.authenticate(email, password);
        
        if (authResult.success && authResult.user) {
            console.log(`✅ [Auth API] Authentication successful for: ${email}`);
            
            // Create session
            const sessionResult = await AuthService.createUserSession(authResult.user.id);
            
            if (sessionResult.success) {
                res.json({
                    success: true,
                    user: authResult.user,
                    sessionId: sessionResult.sessionId,
                    message: 'Authentication successful'
                });
            } else {
                // Authentication succeeded but session creation failed
                console.warn(`⚠️ [Auth API] Session creation failed for: ${email}`);
                res.json({
                    success: true,
                    user: authResult.user,
                    sessionId: null,
                    message: 'Authentication successful (session creation failed)'
                });
            }
        } else {
            console.log(`❌ [Auth API] Authentication failed for: ${email} - ${authResult.error}`);
            res.status(401).json(authResult);
        }
        
    } catch (error: any) {
        console.error('💥 [Auth API] Authentication error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            code: 'SERVER_ERROR',
            details: error?.message || 'Unknown error occurred'
        });
    }
});

/**
 * POST /api/auth/setup-password
 * Setup password for user
 */
router.post('/setup-password', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required'
            });
        }

        console.log(`🔐 [Auth API] Setup password for: ${email}`);
        
        const result = await AuthService.setupPassword(email, password);
        
        if (result.success) {
            res.json(result);
        } else {
            res.status(400).json(result);
        }
        
    } catch (error: any) {
        console.error('Setup password error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to setup password',
            details: error?.message
        });
    }
});

/**
 * POST /api/auth/validate-session
 * Validate user session
 */
router.post('/validate-session', async (req, res) => {
    try {
        const { sessionId } = req.body;
        
        if (!sessionId) {
            return res.status(400).json({
                valid: false,
                error: 'Session ID is required'
            });
        }

        const isValid = await AuthService.validateSession(sessionId);
        res.json({ valid: isValid });
        
    } catch (error: any) {
        console.error('Session validation error:', error);
        res.status(500).json({
            valid: false,
            error: 'Session validation failed'
        });
    }
});

/**
 * POST /api/auth/logout
 * Logout user
 */
router.post('/logout', async (req, res) => {
    try {
        const { sessionId } = req.body;
        
        if (!sessionId) {
            return res.status(400).json({
                success: false,
                error: 'Session ID is required'
            });
        }

        const success = await AuthService.logout(sessionId);
        res.json({ success });
        
    } catch (error: any) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            error: 'Logout failed'
        });
    }
});

/**
 * GET /api/auth/health
 * Health check endpoint
 */
router.get('/health', async (req, res) => {
    try {
        res.json({
            status: 'healthy',
            service: 'authentication',
            timestamp: new Date().toISOString()
        });
    } catch (error: any) {
        res.status(503).json({
            status: 'unhealthy',
            service: 'authentication',
            error: 'Service unavailable',
            timestamp: new Date().toISOString()
        });
    }
});

export default router;

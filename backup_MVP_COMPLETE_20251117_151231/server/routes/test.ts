// server/routes/test.ts - SIMPLE TEST ENDPOINT
import express from 'express';
import AuthService from '../services/AuthService';

const router = express.Router();

/**
 * GET /api/test/auth
 * Test authentication system
 */
router.get('/auth', async (req, res) => {
    try {
        // Test creating a user
        const testUser = await AuthService.createOrUpdateUser('test@test.com', 'Test User');
        
        res.json({
            status: 'Auth system working',
            testUser: testUser.success ? 'User created/updated successfully' : testUser.error,
            timestamp: new Date().toISOString()
        });
        
    } catch (error: any) {
        res.status(500).json({
            status: 'Auth system error',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
});

/**
 * POST /api/test/login
 * Test login
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password required'
            });
        }

        const result = await AuthService.authenticate(email, password);
        res.json(result);
        
    } catch (error: any) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;

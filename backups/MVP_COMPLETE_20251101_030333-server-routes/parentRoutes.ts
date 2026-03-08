import express from 'express';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

// Parent routes will be implemented here
router.get('/test', (req: AuthRequest, res) => {
  res.json({ message: 'Parent route working' });
});

export default router;

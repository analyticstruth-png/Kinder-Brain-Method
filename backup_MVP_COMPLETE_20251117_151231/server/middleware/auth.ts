import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/database';

// JWT secret - use environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// Properly extend Express Request with custom properties
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
        role: string;
        isAdmin: boolean;
      };
    }
  }
}

// Keep your AuthRequest interface for type safety
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
    isAdmin: boolean;
  };
}

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // For admin users, check if it's the specific admin email
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@kinderbrain.com';
    if (decoded.email === ADMIN_EMAIL) {
      req.user = {
        userId: decoded.userId || 'admin-user',
        email: decoded.email,
        role: 'ADMIN',
        isAdmin: true
      };
      return next();
    }

    // For regular users, verify they exist in database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, role: true }
    });

    if (!user) {
      return res.status(403).json({ error: 'User no longer exists' });
    }

    req.user = {
      userId: user.id,
      email: user.email,
      role: user.role || 'USER',
      isAdmin: user.role === 'ADMIN'
    };

    next();
  } catch (error) {
    console.error('Token verification error:', error);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

export const requireTeacherOrAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user?.isAdmin && req.user?.role !== 'TEACHER') {
    return res.status(403).json({ error: 'Teacher or admin access required' });
  }
  next();
};

import 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
        role: string;
        isAdmin: boolean;  // ? Change from optional to required
      };
    }
  }
}
